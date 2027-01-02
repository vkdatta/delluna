export const name="replay-fill";
export const id="dl_4a985dbcd26049be0b6a";
export const url=new URL("../icons/media/playback-controls/replay/replay-fill.svg?v=234295c9a9ed968a3c8af8ae75d1b949fc76e75820be00970228d3a61f8d11ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
