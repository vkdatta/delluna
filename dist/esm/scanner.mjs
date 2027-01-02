export const name="scanner";
export const id="dl_e83bc8c1ed56d28694e5";
export const url=new URL("../icons/devices/peripherals/adf-scanner/scanner/scanner.svg?v=6853ce6af00b45e716e4e1a73f4e81aa80bbb79dfc9f274cf0ebc2ab6023e853",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
