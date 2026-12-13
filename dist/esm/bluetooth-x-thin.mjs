export const name="bluetooth-x-thin";
export const id="dl_5178c2c4b9c94d5f9239";
export const url=new URL("../icons/mobile/connectivity/bluetooth-x/bluetooth-x-thin.svg?v=3e9f3a7814ed9b29f4455e995f29d99a18bcf30f9097f2f20ace57cfdc33f38a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
