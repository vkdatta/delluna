export const name="device-mobile-slash-light";
export const id="dl_dd347a3a540c45509bc0";
export const url=new URL("../icons/mobile/phone/device-mobile-slash/device-mobile-slash-light.svg?v=5d2a671114379cc8cc5a6784443e21bc3c0c972744274287b221d86bef314d04",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
