export const name="path-fill";
export const id="dl_f008d5d7bf104027bec9";
export const url=new URL("../icons/shapes/geometry-vector/path/path-fill.svg?v=01d5f31ae70f7e205761cad87bf8cca7cd09aac3b4badf25f738d6585b4ceeb5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
