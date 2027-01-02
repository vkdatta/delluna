export const name="audio-video-receiver";
export const id="dl_c5b7cd016da879263573";
export const url=new URL("../icons/media/music-audio/audio-video-receiver/audio-video-receiver.svg?v=2ce4c42d905c1b005f3755278513ae5ca63e2de79139eb03ccd5b29e6c6421c7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
