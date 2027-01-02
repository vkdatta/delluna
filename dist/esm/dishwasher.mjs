export const name="dishwasher";
export const id="dl_d5a12ed39027d1350b36";
export const url=new URL("../icons/smart-home/appliances-kitchen/dishwasher/dishwasher.svg?v=9a3c238d0567910e1444c9656e12282fc406c07dfd6e7aa5f45db1ef31577a38",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
