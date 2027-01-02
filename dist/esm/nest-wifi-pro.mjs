export const name="nest-wifi-pro";
export const id="dl_20901e36c7c21013054b";
export const url=new URL("../icons/smart-home/nest-devices/nest-wifi-pro/nest-wifi-pro.svg?v=160d2b154f7b4804c9664c5bcbfc6ee55dc9d0d818b1fc05d11e1d093937b288",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
