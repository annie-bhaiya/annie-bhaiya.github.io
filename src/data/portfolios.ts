function portfolio(name: string, port: number) {
  return import.meta.env.DEV
    ? `http://localhost:${port}/`
    : `https://divyansh.live/${name}/`;
}

export const builds = portfolio("builds", 4322);
export const photobooth = portfolio("photobooth", 4323);
export const studio = portfolio("studio", 4324);
export const docyard = new URL("docyard/", builds).href;
