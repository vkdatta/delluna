export const name="piano-keys";
export const id="dl_4ce26d8b9c254cdbb855";
export const url=new URL("../icons/media/music-audio/piano-keys/piano-keys.svg?v=8209fc820a1af4377847dc000fe4640e5167dd32afdd4a3c72135701d71349f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
