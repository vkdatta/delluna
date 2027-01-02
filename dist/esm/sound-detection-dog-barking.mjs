export const name="sound-detection-dog-barking";
export const id="dl_c187e5e96782e5368968";
export const url=new URL("../icons/media/music-audio/sound-detection-dog-barking/sound-detection-dog-barking.svg?v=8448866cbcacfc5eb2832953ebb060bd303b79befcc4509da27ab77c0a663da9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
