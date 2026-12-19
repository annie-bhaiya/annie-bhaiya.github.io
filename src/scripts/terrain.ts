/** Orthographic relief print. Dimensions and heights are in plate units. */
export function relief(width: number, height: number, seed = 934) {
  let state = seed;
  const random = () => ((state = Math.imul(1664525, state) + 1013904223 >>> 0) / 4294967296);
  const field = Float32Array.from({length: 65536}, () => random() - .5);

  function noise(x: number, y: number) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const i = (xi + 257 * yi) & 65535;
    let u = x - xi, v = y - yi;
    u *= u * (3 - 2*u);
    v *= v * (3 - 2*v);
    return (field[i] * (1-u) + field[(i+1)&65535] * u) * (1-v)
      + (field[(i+257)&65535] * (1-u) + field[(i+258)&65535] * u) * v;
  }

  const scale = width / 1100;
  const pixels = new Uint8ClampedArray(width * height * 4);
  const skyline = new Int32Array(width).fill(height);
  const previous = new Float32Array(width);
  const ridge = [[0,-15],[76,125],[136,247],[170,222],[232,464],[274,388],
    [302,420],[406,188],[441,223],[561,272],[595,226],[619,235],[662,261],
    [730,322],[761,303],[828,482],[879,396],[928,432],[975,290],[1100,-40]];

  const profile = new Float32Array(width);
  let k = 1;
  for (let i=0; i<width; i++) {
    const x = i / scale;
    if (x > ridge[k][0]) k++;
    const [a,b] = ridge[k-1], [c,d] = ridge[k];
    profile[i] = b + (x-a) / (c-a) * (d-b);
  }

  // Draw from the foothills towards the summit. The highest sample in each
  // column masks everything behind it, including occluded valleys.
  for (let z=600; z>=-120; z-=1/scale) {
    let horizon = -1000, last = 0;
    for (let i=0; i<width; i++) {
      const x = i/scale;
      const spine = 40 * noise(x/140, 11) + 30 * Math.sin(.016*x);
      const dz = z - spine;
      const u = x + .02 * z + 45 * noise(x/109,z/131);
      const v = z + 32 * noise(x/80, z/80);
      const at = Math.max(0,Math.min(width-1,Math.round(u*scale)));
      let h = profile[at] - Math.abs(dz) * .98;
      h = Math.max(h, 335 - Math.abs(x - 350 + z*.32) * .88 - Math.abs(z-176),
        305 - Math.abs(x - 806 - z*.21) * 1.12 - Math.abs(z-217)*1.23);
      let amp=153, nx=u/97, ny=v/146;
      for (let octave=0;octave<8;octave++) {
        h += amp * (.21 - Math.abs(noise(nx, ny)));
        const next = nx * 1.94 - ny * .64;
        ny = nx * .64 + ny * 1.94;
        nx = next;
        amp *= .535;
      }
      h -= Math.max(0, 72-x, x-1028) * 1.95;
      horizon = Math.max(horizon - 1.5/scale, h);
      const y = Math.max(0, height - Math.round(h * scale));
      if (y < skyline[i]) {
        const dx = (h - last) * scale;
        const slope = (h - previous[i]) * scale;
        const light = (dx + .66 + .27*slope) / Math.sqrt(1 + dx*dx + slope*slope);
        const snow = Math.min(1, h/310);
        const tone = horizon > h+.5 ? .09 + .28*light : Math.max(.03, Math.min(.98,
          .24 + .89*light + .65*(snow-1) - .15*Math.max(0, slope-1.6)));
        for (let j=y; j<skyline[i];j++) {
          const offset = (j*width+i)*4;
          const dots = Math.cos((i*.86+j*.5) / scale * 1.3) + Math.cos((j*.86-i*.5)/scale*1.3);
          const pigment = Math.min(1,Math.max(0,.5 + (tone + dots*.23 + .44*(random()-.5) - .5)*6));
          const value = 18 + 217*pigment + (random()-.5)*23;
          pixels[offset]=value;
          pixels[offset+1]=value-1;
          pixels[offset+2]=value-5;
          // A rough, dry-brushed edge along the foot of the plate.
          const edge = (height-j)/scale - 30 + 45*noise(x/120,30) + 26*noise(x/21,19)
            + 13*noise(x/3,11) + 6*(random()-.5);
          pixels[offset+3] = edge > 0 || (edge > -13 && random()<.12) ? 255 : 0;
        }
        skyline[i]=y;
      }
      previous[i]=h;
      last=h;
    }
  }
  return pixels;
}
