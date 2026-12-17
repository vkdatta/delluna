export const name="devices-light";
export const id="dl_1e22da2d9307465c83a1";
export const url=new URL("../icons/devices/computers/devices/devices-light.svg?v=c0ac390836b10e0263de014894ecf4a1d94c8d6320b7c149f5e00164b0f01259",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
