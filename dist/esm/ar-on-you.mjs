export const name="ar-on-you";
export const id="dl_021b98fafb38e9766046";
export const url=new URL("../icons/devices/tablets-wearables/ar-on-you/ar-on-you.svg?v=09bfef62521d5534901a440afc9894c5635f768816f312f30ef50b8f1964dc97",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
