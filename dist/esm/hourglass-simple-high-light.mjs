export const name="hourglass-simple-high-light";
export const id="dl_94fb14a7c77f401d81f8";
export const url=new URL("../icons/time/clocks-timers/hourglass-simple-high/hourglass-simple-high-light.svg?v=792389c8f87789b97f347b822effc0291ef9b9a0e6fffd1a1d5d213690a4ab97",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
