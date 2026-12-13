export const name="headset_mic-fill";
export const id="dl_ccefb1e00a26a9a3f583";
export const url=new URL("../icons/media/audio-devices-volume/headset_mic/headset_mic-fill.svg?v=5b594ae9aa79a68888f7899fd5ebb89a6d07444ab3873989e954e18889837194",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
