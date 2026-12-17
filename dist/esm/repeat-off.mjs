export const name="repeat-off";
export const id="dl_9b8040742aef4a5c8591";
export const url=new URL("../icons/media/playback-controls/repeat-off/repeat-off.svg?v=10900aa63d6e7cde097e7e93e7125e927d12810baf360214dca227a40c8958ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
