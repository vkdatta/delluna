export const name="sound-detection-dog-barking";
export const id="dl_c187e5e96782e5368968";
export const url=new URL("../icons/media/music-audio/sound-detection-dog-barking/sound-detection-dog-barking.svg?v=e78684278491a75259327a19205f36a97803f2cc36dbee7a65e9ed35b2ca0221",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
