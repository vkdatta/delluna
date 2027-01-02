export const name="voicemail-2";
export const id="dl_f5772e48320a2e319dee";
export const url=new URL("../icons/media/music-audio/voicemail-2/voicemail-2.svg?v=865572aa32df86ec13d3076e90190e42d41103cb349f630719c3cc14ff4f9c24",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
