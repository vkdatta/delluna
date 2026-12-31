export const name="monitor-arrow-up-light";
export const id="dl_bfb33fc6c8a7447dab5e";
export const url=new URL("../icons/devices/computers/monitor-arrow-up/monitor-arrow-up-light.svg?v=b0fad08f023a03865302e65dc1bb674d7fdff0cd1c0afa7ffc59ebb5152be44a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
