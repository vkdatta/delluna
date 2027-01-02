export const name="temple-hindu";
export const id="dl_0df33fa5ad3ccc66ba27";
export const url=new URL("../icons/maps-places/buildings/temple-hindu/temple-hindu.svg?v=95b988533d6fee73b539d8b4afe509805441e83efb8578b55aaa5e55eec00209",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
