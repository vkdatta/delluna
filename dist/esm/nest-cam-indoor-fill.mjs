export const name="nest-cam-indoor-fill";
export const id="dl_a7222ebb8abcd3e6362a";
export const url=new URL("../icons/smart-home/nest-devices/nest-cam-indoor/nest-cam-indoor-fill.svg?v=97cf87cd8f3ffb7431fdbca9f6aafa1ad54a6398afdfef7cb14f996875c27b0c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
