export const name="nest-display";
export const id="dl_1ac4eca3ffa555d8bb3d";
export const url=new URL("../icons/smart-home/nest-devices/nest-display/nest-display.svg?v=50fa818dee35a626391a73481dbf611240a35e72024f83e544259026ef1d30c6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
