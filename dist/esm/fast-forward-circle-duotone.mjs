export const name="fast-forward-circle-duotone";
export const id="dl_df062a244e1d4749a429";
export const url=new URL("../icons/media/playback-controls/fast-forward-circle/fast-forward-circle-duotone.svg?v=66c35a2b6e71ad5eaf76815688af167d1c884f561c8f1f6e46d87c0510ee17a5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
