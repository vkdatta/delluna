export const name="fit-page-width-fill";
export const id="dl_004e966776d34ee40d06";
export const url=new URL("../icons/arrows/expand-collapse/fit-page-width/fit-page-width-fill.svg?v=24d6cfa0c05b4fbd3930f2f601aea2bad755812e4394493e898a93abd9eb708b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
