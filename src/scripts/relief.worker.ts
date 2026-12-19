import {relief} from "./terrain";

self.onmessage = ({data: {width, height}}) => {
  const pixels = relief(width, height);
  self.postMessage(pixels, {transfer: [pixels.buffer]});
};
