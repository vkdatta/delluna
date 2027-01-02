export const name="connected-tv-fill";
export const id="dl_81c8671a8a9074dabc2e";
export const url=new URL("../icons/media/video-cinema/connected-tv/connected-tv-fill.svg?v=ebb94bf5d112a2db45a5c1cb3a0eb7641884e48f220d5fb7eddb030f1403649c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
