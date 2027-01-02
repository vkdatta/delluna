export const name="dinner-dining";
export const id="dl_5e9990a98157cdc6e4a7";
export const url=new URL("../icons/food-drink/food/dinner-dining/dinner-dining.svg?v=a320833f1bd75374f640ad588ff2d697e7e2f3770a93eff96278a966ea58b807",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
