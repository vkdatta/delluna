export const name="wifi_password-fill";
export const id="dl_1c8525f9862c8bec50e5";
export const url=new URL("../icons/mobile/wifi/wifi_password/wifi_password-fill.svg?v=0ca30d0b9894b6182441aab2ff15883e545f5c2ee24e8256c11903d7b8aaf361",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
