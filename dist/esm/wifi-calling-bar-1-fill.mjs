export const name="wifi-calling-bar-1-fill";
export const id="dl_273dc460827a86ca47df";
export const url=new URL("../icons/mobile/wifi/wifi-calling-bar-1/wifi-calling-bar-1-fill.svg?v=ecacafcd9623cb22411bc2430df9fa92f16458d80ffac9f1de112c7b72ea4363",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
