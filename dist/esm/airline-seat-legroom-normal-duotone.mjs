export const name="airline-seat-legroom-normal-duotone";
export const id="dl_865ba34206c44e33a5f0";
export const url=new URL("../icons/icons/airline-seat-legroom-normal/airline-seat-legroom-normal-duotone.svg?v=9f24fcc0fe4f0beba4cc07a415723eafdacc8031e4db03fe1fc910fe1b8cd4b1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
