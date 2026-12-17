export const name="screencast";
export const id="dl_b41742db8f568410a8d9";
export const url=new URL("../icons/media/video-cinema/screencast/screencast.svg?v=2245e0a4a14f671f0b5c0338702b4b7edd70deb7dad5b51fa43e7f47dcae4458",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
