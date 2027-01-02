export const name="spatial-gallery";
export const id="dl_7e51b0558844dd656c8c";
export const url=new URL("../icons/media/images-gallery/spatial-gallery/spatial-gallery.svg?v=89f3afc06d591fff7ba78dfa560407ec79de5e929bc53dd3a66b4051cd1853bb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
