export const name="pepper-light";
export const id="dl_aef3134b0d7442a68fb6";
export const url=new URL("../icons/food-drink/food/pepper/pepper-light.svg?v=f879d7ca077847c887a68bccf77706c623cdb77f456bafa0fdbc3da7ec552a38",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
