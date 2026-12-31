export const name="cookie-light";
export const id="dl_21ee4f8115b341dbadbf";
export const url=new URL("../icons/food-drink/food/cookie/cookie-light.svg?v=3807d85d9a061a5be75bce4fbfe7c0254906eff3e4728a8586c4c884d2b60075",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
