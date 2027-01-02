export const name="nest-audio-fill";
export const id="dl_ba3d34e7c900ee6c6d79";
export const url=new URL("../icons/smart-home/nest-devices/nest-audio/nest-audio-fill.svg?v=5ab4d04792456b84fc5876362b9737987839a6944af47056a864d24f520a124a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
