export const name="table-large-fill";
export const id="dl_5383d8db741342dfe09b";
export const url=new URL("../icons/text-editing/tables/table-large/table-large-fill.svg?v=b63c8e3743d2dbba2adbe8fe08667e1aead90aa0d010a999017ae366f0fc68a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
