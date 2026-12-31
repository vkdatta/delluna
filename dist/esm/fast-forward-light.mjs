export const name="fast-forward-light";
export const id="dl_ce25d150d07149c9be70";
export const url=new URL("../icons/media/playback-controls/fast-forward/fast-forward-light.svg?v=81632c2131c551bf521341ffb6cae8a8404d4cbb0400e45aa9ccc9391e282056",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
