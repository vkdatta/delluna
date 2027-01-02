export const name="circles-ext";
export const id="dl_9769da67d93eba824a9b";
export const url=new URL("../icons/shapes/basic-shapes/circles-ext/circles-ext.svg?v=5c9b4512b107744000c9fd4fe31f3a3c1cf0b2bc33a0782b12f2cb4f9a562529",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
