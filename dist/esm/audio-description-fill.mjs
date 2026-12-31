export const name="audio-description-fill";
export const id="dl_85117686f2bafe9f0095";
export const url=new URL("../icons/media/music-audio/audio-description/audio-description-fill.svg?v=e63c0872fe98a9e39d656b2d5c291fcda8c9457e80cce3b8f3c0ae60ef580fb6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
