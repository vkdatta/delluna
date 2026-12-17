export const name="audio-waveform";
export const id="dl_cca15825f6cd4a18ba0d";
export const url=new URL("../icons/media/music-audio/audio-waveform/audio-waveform.svg?v=b509c905e4bc4486108cd624e6c36aca41f2037547666094ede5d698a739dcbd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
