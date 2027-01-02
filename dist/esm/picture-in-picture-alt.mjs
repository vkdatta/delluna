export const name="picture-in-picture-alt";
export const id="dl_affddddc581479b9f7fd";
export const url=new URL("../icons/media/images-gallery/picture-in-picture-alt/picture-in-picture-alt.svg?v=b172fc8417b2a911fd6d1826c87eca46ae0045a832ed654391254b08963b210d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
