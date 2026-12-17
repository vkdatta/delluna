export const name="monitor-off";
export const id="dl_66f21ad6132846a38e0f";
export const url=new URL("../icons/devices/computers/monitor-off/monitor-off.svg?v=a1b8d5497ab28d8554dcd928def8a8d562fb72c74eee34b7b9d3a397e4dc5969",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
