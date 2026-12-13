export const name="pause_circle-fill";
export const id="dl_26c96c97b2ab49d23e67";
export const url=new URL("../icons/media/playback-controls/pause_circle/pause_circle-fill.svg?v=481a11943d0d76c5b60333d455f9fc8935079c0f79d45092a87cf994326e3807",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
