export const name="yoshoku-fill";
export const id="dl_98dc5e4a9ecb5ba959c8";
export const url=new URL("../icons/food-drink/food/yoshoku/yoshoku-fill.svg?v=ebc74665af83d74ce5eb8907b76e5d15c1e47e820cb609f95213a3f579fdfe0e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
