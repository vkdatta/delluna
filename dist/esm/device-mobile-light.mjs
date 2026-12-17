export const name="device-mobile-light";
export const id="dl_39d29fedfde342ff8709";
export const url=new URL("../icons/mobile/phone/device-mobile/device-mobile-light.svg?v=df8d17a71d8e0f6969a4f4c52e640e12dadf9cb28d23ef50dc0583ad22cb7a09",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
