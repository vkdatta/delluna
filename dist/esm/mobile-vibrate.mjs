export const name="mobile-vibrate";
export const id="dl_9647fccc4ccf0d53cc09";
export const url=new URL("../icons/mobile/phone/mobile-vibrate/mobile-vibrate.svg?v=1b4b73e951a9cfe992e016cebddd24d390face82b2bd26f4650831c32f5a7425",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
