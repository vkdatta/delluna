export const name="audio-lines-x";
export const id="dl_ec9119c9bc7945cea63c";
export const url=new URL("../icons/media/music-audio/audio-lines-x/audio-lines-x.svg?v=a37d1a231f9027262e0b9588b77c6018dcbf7ad3c4e7630a60ba95ccbc86b1c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
