export const name="paint-brush-broad-fill";
export const id="dl_0542f182a1174f2fae0c";
export const url=new URL("../icons/drawing-design/drawing-tools/paint-brush-broad/paint-brush-broad-fill.svg?v=40f08bf5d9f8bf5b392574f544e680ee781443973aa02bccd1f56f3dbd0aa3fc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
