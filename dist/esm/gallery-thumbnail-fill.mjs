export const name="gallery-thumbnail-fill";
export const id="dl_c533fb254c14f60ba190";
export const url=new URL("../icons/media/images-gallery/gallery-thumbnail/gallery-thumbnail-fill.svg?v=9060abcda21d4bdc70146660709ced7bbb1dd6e6fbdb8b259242f9227ac999d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
