export const name="table-view";
export const id="dl_d01fa6742f9d57fb8223";
export const url=new URL("../icons/text-editing/tables/table-view/table-view.svg?v=f0277653263f6cc4732e328780dee0530fa64cd77f277668e8ce7efb3a20f698",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
