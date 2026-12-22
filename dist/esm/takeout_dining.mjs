export const name="takeout_dining";
export const id="dl_718ff9386ba26a30e730";
export const url=new URL("../icons/food-drink/food/takeout_dining/takeout_dining.svg?v=d198565b51d6d5bfdf321f61ef24ceaed1f80cc695fdc40ea47bd0b16e74c9c8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
