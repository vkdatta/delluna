export const name="split-scene-right";
export const id="dl_d8936d1da97ac6101b62";
export const url=new URL("../icons/ui/layout-panels/split-scene-right/split-scene-right.svg?v=14944906f013dae74e4f07bd4f04be8415037330f30bfed59c437de8d3f005e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
