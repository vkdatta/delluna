export const name="device-mobile-slash-duotone";
export const id="dl_00b95db5ce434c03bc6e";
export const url=new URL("../icons/mobile/phone/device-mobile-slash/device-mobile-slash-duotone.svg?v=472d9585b731a7c4227c31b1b27368d4903c37290d853ad579930b628ade9217",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
