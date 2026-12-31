export const name="chevrons-up-down";
export const id="dl_6bb6cc67ca7343028dc6";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-up-down/chevrons-up-down.svg?v=d2f6cd16dcd181865405663254ed5989c81e3ef47c5564e43bb2f542d98c281c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
