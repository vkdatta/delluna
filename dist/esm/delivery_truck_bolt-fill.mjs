export const name="delivery_truck_bolt-fill";
export const id="dl_2a37ff0c1441f068be49";
export const url=new URL("../icons/finance-commerce/shopping-retail/delivery_truck_bolt/delivery_truck_bolt-fill.svg?v=38cfde653d0670b03d364fc2271e10a035f9ca5e936803ba21362fc67caa63cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
