export const name="device-mobile-camera-light";
export const id="dl_118f3a6ad8a2494f8529";
export const url=new URL("../icons/mobile/phone/device-mobile-camera/device-mobile-camera-light.svg?v=d805e3c158f940c644d79e9da59c538724a1bf120bfac0e39a9c546496e08ead",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
