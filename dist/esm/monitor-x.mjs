export const name="monitor-x";
export const id="dl_2910c8c94707479d9512";
export const url=new URL("../icons/devices/computers/monitor-x/monitor-x.svg?v=afc5408ec902700d2e7b9116cd5271b5afac60e6265206f0fc82c0ba117d6707",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
