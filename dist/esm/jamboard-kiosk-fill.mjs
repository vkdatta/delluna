export const name="jamboard-kiosk-fill";
export const id="dl_2dcb00a908bf83d33bbe";
export const url=new URL("../icons/devices/computers/jamboard-kiosk/jamboard-kiosk-fill.svg?v=1b0228e7fa32883619ea5b387196dcc8d1bf258559f328ddd85ddbb67c324181",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
