export const name="delivery_truck_speed";
export const id="dl_58c1b33fb1533d063213";
export const url=new URL("../icons/finance-commerce/shopping-retail/delivery_truck_speed/delivery_truck_speed.svg?v=246e1141148b24900cafb5d0419278d15c51fb77c194b8f2ecb2a21b1113f0e6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
