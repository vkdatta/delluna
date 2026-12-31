export const name="monitor-arrow-up";
export const id="dl_3862fcb12169469ab7e8";
export const url=new URL("../icons/devices/computers/monitor-arrow-up/monitor-arrow-up.svg?v=b58294ed97f54fa24937f3c9d6bfd10c380788a910f3c82cded9b4d4d0713d67",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
