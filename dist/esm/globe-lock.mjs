export const name="globe-lock";
export const id="dl_96c7ef4883f545df8401";
export const url=new URL("../icons/maps-places/globes-world/globe-lock/globe-lock.svg?v=1017e286886ebf546bb050bba189c538846666b5dd55e9cd049feabdcd14b68c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
