export const name="piano-keys-fill";
export const id="dl_4adefd7c55aa48a0b20f";
export const url=new URL("../icons/media/music-audio/piano-keys/piano-keys-fill.svg?v=187e49be17dc3c87e50d09941ca5d7fb350acab3958a1d9c112eb6ad14e25546",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
