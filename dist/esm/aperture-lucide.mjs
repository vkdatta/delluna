export const name="aperture-lucide";
export const id="dl_a76b97a9793142638a55";
export const url=new URL("../icons/media/photography-camera/aperture-lucide/aperture-lucide.svg?v=94d3fad66c4b43d094f4e8bc23bb1e3cce5f2d1e3ba227aec97a5b97e16613c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
