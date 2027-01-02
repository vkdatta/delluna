export const name="gallery-thumbnail";
export const id="dl_ceb7f4cb46afbedcd732";
export const url=new URL("../icons/media/images-gallery/gallery-thumbnail/gallery-thumbnail.svg?v=c7cd2bb5d42018c302c18f76aeed9505bf295b352b259149bbfb7cd725eddf9b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
