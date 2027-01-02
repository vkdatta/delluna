export const name="takeout-dining";
export const id="dl_718ff9386ba26a30e730";
export const url=new URL("../icons/food-drink/food/takeout-dining/takeout-dining.svg?v=72b7c9bc7fbcf549d666edb5d3b76114ce1a2c038d06d61f2613e614a317827f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
