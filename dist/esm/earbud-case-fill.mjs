export const name="earbud-case-fill";
export const id="dl_9a7e23f6a46c86a771d4";
export const url=new URL("../icons/media/audio-devices-volume/earbud-case/earbud-case-fill.svg?v=ec333563ffe212ac42faad7c5cce56943256f0296d47f1e023892670bb4fae7e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
