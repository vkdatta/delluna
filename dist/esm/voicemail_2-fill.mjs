export const name="voicemail_2-fill";
export const id="dl_1a0da3dac10b5798dda8";
export const url=new URL("../icons/media/music-audio/voicemail_2/voicemail_2-fill.svg?v=6f50d2f4ae1d32cb18f8456a99abc4c2f342b073c7353313552d9043fc8356c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
