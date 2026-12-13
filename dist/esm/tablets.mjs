export const name="tablets";
export const id="dl_a2914f7da3494387a335";
export const url=new URL("../icons/devices/tablets-wearables/tablets/tablets.svg?v=5ed6cd7cf4fc84ca4863c2c7cc90344992808bb0001c50a923c4f61914574966",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
