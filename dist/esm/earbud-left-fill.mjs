export const name="earbud-left-fill";
export const id="dl_1fa34e8b84993d18ff66";
export const url=new URL("../icons/media/audio-devices-volume/earbud-left/earbud-left-fill.svg?v=b4db45b18a2542192d6e0ab2664c9aea4958a8c8fd4a79a9c26e028536ea71da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
