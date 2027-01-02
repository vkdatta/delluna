export const name="soundbar-fill";
export const id="dl_c6464dd5bc0e495c8bdf";
export const url=new URL("../icons/media/audio-devices-volume/soundbar/soundbar-fill.svg?v=bcf7e2c6d7d2733bb65ce8bd482ac73bcb68c8b931381a634f02a7a10a214b29",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
