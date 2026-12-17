export const name="monitor-play-light";
export const id="dl_53fcf540e8974fdfafa0";
export const url=new URL("../icons/devices/computers/monitor-play/monitor-play-light.svg?v=ead1050b6261d5ae847bbfb177d4777475c3091571fbedc532134a4ea479b729",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
