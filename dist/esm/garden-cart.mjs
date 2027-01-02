export const name="garden-cart";
export const id="dl_b3a60f1b1a026e3e9f88";
export const url=new URL("../icons/nature/plants-trees/garden-cart/garden-cart.svg?v=361dfaa1cf668ab1ad8e7644f9da520b42a8e750a294383469245e13307ce9f6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
