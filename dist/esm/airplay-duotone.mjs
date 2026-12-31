export const name="airplay-duotone";
export const id="dl_5963b1e861674f5aad15";
export const url=new URL("../icons/devices/computers/airplay/airplay-duotone.svg?v=3f4c820e1eb4b336ab7f39ec4945874f4a9a7d80102e81e69dcabca1ccc110b7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
