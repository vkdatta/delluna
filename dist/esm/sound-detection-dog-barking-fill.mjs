export const name="sound-detection-dog-barking-fill";
export const id="dl_00ad3f3a9b17461af661";
export const url=new URL("../icons/media/music-audio/sound-detection-dog-barking/sound-detection-dog-barking-fill.svg?v=09423e3bc4df6d67023d5bb1c8e6ccda41c3587697a2beb82187585075b74b08",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
