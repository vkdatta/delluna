export const name="image-light";
export const id="dl_2b4d81a1476c458fbc24";
export const url=new URL("../icons/media/images-gallery/image/image-light.svg?v=148e506672999a455eb0f735e7730eee308d0140a8efab228b937025134b4a20",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
