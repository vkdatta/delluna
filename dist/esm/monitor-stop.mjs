export const name="monitor-stop";
export const id="dl_7c209dcb486a4aeb8c85";
export const url=new URL("../icons/devices/computers/monitor-stop/monitor-stop.svg?v=f70a82b344d260f209ff082cf8d4826c51723ebb0f83eeb85b589bfe5dc9a72d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
