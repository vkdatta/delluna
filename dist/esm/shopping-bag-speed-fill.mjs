export const name="shopping-bag-speed-fill";
export const id="dl_8e712d08a647937e58cc";
export const url=new URL("../icons/finance-commerce/shopping-retail/shopping-bag-speed/shopping-bag-speed-fill.svg?v=d2c4044ee7a4aeb6c763b94640db9b4174d69175bb74dd43f782b3545dbf5e16",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
