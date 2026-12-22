export const name="fast-forward-circle-fill";
export const id="dl_b8c77b3e9fbf41c483d7";
export const url=new URL("../icons/media/playback-controls/fast-forward-circle/fast-forward-circle-fill.svg?v=38543c15a231591d8d36b9ccb524e1c25e99565d941b268988f01bbc156613d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
