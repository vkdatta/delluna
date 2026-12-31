export const name="ear-fill";
export const id="dl_3a54e1ba5fc44414acb7";
export const url=new URL("../icons/media/audio-devices-volume/ear/ear-fill.svg?v=ce76268c801c9b01210cf5e1d5949a001d816e1c3af4f77a4a5eb16fa7aaa71a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
