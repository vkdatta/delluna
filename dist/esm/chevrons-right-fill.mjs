export const name="chevrons-right-fill";
export const id="dl_c45739f7fd414e91a8c4";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-right/chevrons-right-fill.svg?v=d811fe1316a749a9efc0aa9dd5089675014470baa57d9803a41b5c699fbda534",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
