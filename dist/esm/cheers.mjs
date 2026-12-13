export const name="cheers";
export const id="dl_c6c7c3c492e8440fab26";
export const url=new URL("../icons/food-drink/drinks/cheers/cheers.svg?v=0a5936502aaac9d7e5db2adae7c53922c70e2df69eea3ba262f81b4660f9905d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
