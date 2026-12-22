export const name="gallery-thumbnail";
export const id="dl_ceb7f4cb46afbedcd732";
export const url=new URL("../icons/media/images-gallery/gallery-thumbnail/gallery-thumbnail.svg?v=c5d6be8ea91ecf2e0478a6d92873ede6b1aa253045100fa21d3ced28df551d40",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
