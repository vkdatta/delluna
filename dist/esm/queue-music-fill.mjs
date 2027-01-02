export const name="queue-music-fill";
export const id="dl_641f7b9e6332f0601e52";
export const url=new URL("../icons/media/playback-controls/queue-music/queue-music-fill.svg?v=fbc8ef788dbb5ce64e4816f762131ffb2b206101b5f00b81e14cc2f366413a91",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
