export const name="webcam-slash-duotone";
export const id="dl_37fe1ddfde02ce2fca70";
export const url=new URL("../icons/media/video-cinema/webcam-slash/webcam-slash-duotone.svg?v=47cebec265c95db559c211b32fd0ea382c7de635abb92816147045b030b39cd0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
