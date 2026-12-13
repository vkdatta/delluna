export const name="cube-fill";
export const id="dl_96ef6690b0844e0e8432";
export const url=new URL("../icons/shapes/basic-shapes/cube/cube-fill.svg?v=9c681bfc8547fbb142d5df4d69ad923af5c422fea1013e6d69c32cef9ced3de3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
