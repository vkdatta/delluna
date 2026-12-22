export const name="photo_frame-fill";
export const id="dl_51cb0e5928bced0989e6";
export const url=new URL("../icons/media/images-gallery/photo_frame/photo_frame-fill.svg?v=2bdf327166fb0612de25822c70a5068c378846e4483c3a99bbc5a3b434aa0273",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
