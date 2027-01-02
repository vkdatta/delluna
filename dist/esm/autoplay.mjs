export const name="autoplay";
export const id="dl_7efed7b7314298f424c8";
export const url=new URL("../icons/media/playback-controls/autoplay/autoplay.svg?v=9f80c4b11a7f88fe8028c81ebf12e3295652ca1a4f24feed2a277f114c607556",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
