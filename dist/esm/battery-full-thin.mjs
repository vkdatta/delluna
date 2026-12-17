export const name="battery-full-thin";
export const id="dl_e3b9949cf60044c18b5f";
export const url=new URL("../icons/mobile/battery/battery-full/battery-full-thin.svg?v=2f3502a5ee609a1ea5a7b70974aa1dd8e996c493eaa6b4868dbb4739c5724e6e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
