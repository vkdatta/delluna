export const name="computer-fill";
export const id="dl_b742001e651694d912a2";
export const url=new URL("../icons/devices/computers/computer/computer-fill.svg?v=a3de4824826a45c0f5e6390ad1ced8eceac1af3a7e611d5c2450c789f77b82f5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
