export const name="earbuds-fill";
export const id="dl_9f637778381afbd640a3";
export const url=new URL("../icons/media/audio-devices-volume/earbuds/earbuds-fill.svg?v=eaf4062181295fa01a29767420f188c5d7c9012232bc87aa134d2f2790060980",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
