export const name="dehaze-fill";
export const id="dl_064ba5234ba91a7ccda4";
export const url=new URL("../icons/media/image-editing/dehaze/dehaze-fill.svg?v=45bc7e5811c8a689db5d1e1282073c96ef97f09d6a751794bd8ee2665a21b7a7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
