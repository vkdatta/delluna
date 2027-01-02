export const name="noise-aware-fill";
export const id="dl_d9961857a88cf715ae63";
export const url=new URL("../icons/media/audio-devices-volume/noise-aware/noise-aware-fill.svg?v=c56a9c9ce027f382aedc1df4c23727f40e325fafd7d8046394b60b9e72fe78a1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
