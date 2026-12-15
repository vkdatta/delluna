export const name="wifi-exclamation-fill";
export const id="dl_bf45f0ab20f74de59726";
export const url=new URL("../icons/wifi-icons/wifi-exclamation/wifi-exclamation-fill.svg?v=3ed09ec4f10cde12057961a0409e454f35f1d52074f148764b2cd648a7cd4d29",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
