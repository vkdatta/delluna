export const name="live-tv-fill";
export const id="dl_9ec12f4b83c51cd7df6b";
export const url=new URL("../icons/media/video-cinema/live-tv/live-tv-fill.svg?v=91748ef13636b4873a1c0c8ebfa02ad21342b2ed8a24cdbba3161b4aa18586d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
