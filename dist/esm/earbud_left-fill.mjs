export const name="earbud_left-fill";
export const id="dl_1fa34e8b84993d18ff66";
export const url=new URL("../icons/media/audio-devices-volume/earbud_left/earbud_left-fill.svg?v=24257fd5e7d751f01fec25cf8dd1a0b05ee62c4dbb601bba6953c2739c249ce0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
