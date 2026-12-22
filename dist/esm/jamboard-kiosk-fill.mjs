export const name="jamboard-kiosk-fill";
export const id="dl_2dcb00a908bf83d33bbe";
export const url=new URL("../icons/devices/computers/jamboard-kiosk/jamboard-kiosk-fill.svg?v=adf66900d23692363fccd2b89da69662f87a411a94f63bfa18c685cf92ade2af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
