export const name="disc-fill";
export const id="dl_e03a5ab1744d4407b4a7";
export const url=new URL("../icons/media/music-audio/disc/disc-fill.svg?v=eab7e7a209474fa1f7db6607aa2e2ef8a8eaed4384424b8fc03e2668884268dc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
