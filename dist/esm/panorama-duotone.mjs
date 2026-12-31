export const name="panorama-duotone";
export const id="dl_a2bfc6cef5bb4ea09fa3";
export const url=new URL("../icons/media/images-gallery/panorama/panorama-duotone.svg?v=6c27121837ba14d11d7ea35a132aac3512ab522cfd5f93c7927a34048f940fed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
