export const name="window-sensor-fill";
export const id="dl_db41694946dd5aa0c7db";
export const url=new URL("../icons/ui/windows-tabs/window-sensor/window-sensor-fill.svg?v=3c21b796fe0b28ac8320e5c363e11311db5680a6427d8574dbf049869cc3f2f5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
