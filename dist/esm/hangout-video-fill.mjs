export const name="hangout-video-fill";
export const id="dl_d9e0b4d4cbb1dd445270";
export const url=new URL("../icons/media/video-cinema/hangout-video/hangout-video-fill.svg?v=f86841eff996c2ceeb5f7901ae7367a8053e308d6877950de92eccc2b0947af9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
