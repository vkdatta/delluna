export const name="shapes";
export const id="dl_8fccafaf263e49379859";
export const url=new URL("../icons/shapes/basic-shapes/shapes/shapes.svg?v=586d8aa6efd1749dd9e2d46765b7c7e3555af3b18ab241067751a30169f9d41c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
