export const name="candy-off";
export const id="dl_fddcab5393b5434598c0";
export const url=new URL("../icons/food-drink/food/candy-off/candy-off.svg?v=e5b76af41a4e79b0d88db52999d5ed8f6f742fc0b16e470579fbf8b790979fcf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
