export const name="lightbulb-filament-light";
export const id="dl_658122f4508a4d0592d2";
export const url=new URL("../icons/smart-home/lighting/lightbulb-filament/lightbulb-filament-light.svg?v=04eeecaeef92ddacb2fc1de6d3bd136eb48d2c5abe0c547abaef6c1251fc3f07",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
