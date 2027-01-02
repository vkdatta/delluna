export const name="earbud-right-fill";
export const id="dl_4bf929c59c723447df43";
export const url=new URL("../icons/media/audio-devices-volume/earbud-right/earbud-right-fill.svg?v=8fb2e95a087938c5278a25eff49e6d4e0b56b2ab94b17664d62fb762ea5d306f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
