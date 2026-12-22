export const name="hourglass-simple-high-duotone";
export const id="dl_cb5d7434857840fca53a";
export const url=new URL("../icons/time/clocks-timers/hourglass-simple-high/hourglass-simple-high-duotone.svg?v=4ed268576a5397ab06575178aa046aefc55d9c59721f2d0e8a9c788426274bae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
