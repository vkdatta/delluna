export const name="apparel";
export const id="dl_f02ed5923b844d70ad01";
export const url=new URL("../icons/leisure/fashion/apparel/apparel.svg?v=686cfa2df67bece86a21b8a92180e3f2696f3d950211ed3e63ea777206da030e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
