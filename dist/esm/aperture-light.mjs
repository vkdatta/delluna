export const name="aperture-light";
export const id="dl_7ba7952fb27c4e998b18";
export const url=new URL("../icons/media/photography-camera/aperture/aperture-light.svg?v=4c634b4f24cada9f2b0fdeffc4019943a4d9a6616096ce221268f59703129cc9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
