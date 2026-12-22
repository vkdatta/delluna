export const name="headset-fill";
export const id="dl_2148b9844ba64697bc9a";
export const url=new URL("../icons/media/audio-devices-volume/headset/headset-fill.svg?v=2a9eb5ea36f879947c7222ceddb84b66b89d91340c580edcfa51662f8015393c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
