export const name="croissant";
export const id="dl_f65963e3d38b4cc2bea4";
export const url=new URL("../icons/food-drink/food/croissant/croissant.svg?v=21d41f38a003f9b2807b9be1c09e19e63395ab31f54c515db4f0c3a34821987f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
