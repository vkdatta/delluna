export const name="battery_plus";
export const id="dl_7826762099919723e895";
export const url=new URL("../icons/mobile/battery/battery_plus/battery_plus.svg?v=50243df8d332edbf07be31661d67b0b519fb9c11bdb4fabdcf26cbbd4161808e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
