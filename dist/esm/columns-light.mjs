export const name="columns-light";
export const id="dl_ef6ba0272cb048d59f4b";
export const url=new URL("../icons/text-editing/tables/columns/columns-light.svg?v=337ca58348d22f691d678ce9274911b6b6639d34fba38ef249e48f6355a0b1f5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
