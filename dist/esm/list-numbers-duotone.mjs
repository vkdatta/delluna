export const name="list-numbers-duotone";
export const id="dl_e488218c0781494d83e0";
export const url=new URL("../icons/text-editing/lists/list-numbers/list-numbers-duotone.svg?v=51abf7bb36df214016951acdf3491f4bff71fbf5b9780a8b394e9cc53bae823f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
