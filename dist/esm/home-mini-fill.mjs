export const name="home-mini-fill";
export const id="dl_c8094d7b55bdb00641de";
export const url=new URL("../icons/smart-home/nest-devices/home-mini/home-mini-fill.svg?v=9ab3eb9a683c0eac69fc2589a697d85a127316ef04be13ffd67af7dde8a7dac2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
