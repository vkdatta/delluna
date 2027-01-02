export const name="wifi-tethering-fill";
export const id="dl_b205ca1d90a1aec7915d";
export const url=new URL("../icons/mobile/wifi/wifi-tethering/wifi-tethering-fill.svg?v=0c687b9f285bb201490bdb6410afe2840f291f1424abdd4eaefdd60f36fd3a65",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
