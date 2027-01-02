export const name="nfc-fill";
export const id="dl_42d8f8e5c14d7e4f62d1";
export const url=new URL("../icons/mobile/connectivity/nfc/nfc-fill.svg?v=06a88f47f5e8db3e54f8123ee2f88ef99e808cf6479384ff6f34987ccfdc4eda",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
