export const name="paint-brush-fill";
export const id="dl_dc54c7b01c0f4d55b2ff";
export const url=new URL("../icons/drawing-design/drawing-tools/paint-brush/paint-brush-fill.svg?v=182a006d86888c3c40f5c9b1707fe0b3e6e6ea3c4c9a12210e6113d182c1a588",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
