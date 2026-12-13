export const name="bluetooth-x-fill";
export const id="dl_d6a11d36252144a798a7";
export const url=new URL("../icons/mobile/connectivity/bluetooth-x/bluetooth-x-fill.svg?v=a086e57ba7e331c5267b06415cc2b246c822030a81bff243b0f7ac5a82ccd81d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
