export const name="table-view";
export const id="dl_d01fa6742f9d57fb8223";
export const url=new URL("../icons/text-editing/tables/table-view/table-view.svg?v=c4bc537e7e5b9fa6d76abfd57292a38f3d98d5159e162229ffdc9a904a8ece19",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
