export const name="featured-seasonal-and-gifts-fill";
export const id="dl_3c46a93a1445d8ea7201";
export const url=new URL("../icons/finance-commerce/shopping-retail/featured-seasonal-and-gifts/featured-seasonal-and-gifts-fill.svg?v=62aa9718edd96e49916a5060eb2ba818a106c526ce46d454af11ce42e541c1e6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
