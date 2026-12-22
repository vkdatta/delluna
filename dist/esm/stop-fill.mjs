export const name="stop-fill";
export const id="dl_1e816f263a37e8e2cb7a";
export const url=new URL("../icons/media/playback-controls/stop/stop-fill.svg?v=7d9cb9f0bc3363ba8846cf915bc8a84e824804025defaba58eb9df8c21105bb1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
