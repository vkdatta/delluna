export const name="earbud-left";
export const id="dl_9f91d920f531ce1b75b5";
export const url=new URL("../icons/media/audio-devices-volume/earbud-left/earbud-left.svg?v=4ba7c1dc82300c5d1a285e2e08e309d543b2b38c1b7994320b125595e500356b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
