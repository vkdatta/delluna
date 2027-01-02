export const name="jamboard-kiosk";
export const id="dl_07644d769edce69d1ddd";
export const url=new URL("../icons/devices/computers/jamboard-kiosk/jamboard-kiosk.svg?v=9a2cde702a0332cd9bab1f8385619b5f712fe385338eb6c556607d15ba604dcf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
