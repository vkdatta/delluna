export const name="table-restaurant-fill";
export const id="dl_f683a45c45478164807a";
export const url=new URL("../icons/smart-home/doors-windows-furniture/table-restaurant/table-restaurant-fill.svg?v=36d9d10efe797a74d8ecbba4608480d3a805eec812fbf0136d3c03d4e5f65fdd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
