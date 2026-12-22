export const name="adf-scanner";
export const id="dl_e83bc8c1ed56d28694e5";
export const url=new URL("../icons/devices/peripherals/adf-scanner/adf-scanner.svg?v=fb9727c6fe8964831e1911595624c280afe65a996225287b57e1b9d999d1074f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
