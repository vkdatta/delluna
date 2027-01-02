export const name="closed-captioning";
export const id="dl_e85fc53270d34a94a0be";
export const url=new URL("../icons/media/video-cinema/closed-captioning/closed-captioning.svg?v=73c07d44cd2ba00ac014b716f58149d7bcde2b3989e01b960332e6c40f1c3ce2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
