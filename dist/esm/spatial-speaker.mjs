export const name="spatial-speaker";
export const id="dl_5017b02c03fc4533a11e";
export const url=new URL("../icons/media/audio-devices-volume/spatial-speaker/spatial-speaker.svg?v=7664089daf94e716ec5625036e72d714d83b97584e45a5e621925062a6072a09",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
