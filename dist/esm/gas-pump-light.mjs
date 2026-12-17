export const name="gas-pump-light";
export const id="dl_0c1090a35d9745ccb67a";
export const url=new URL("../icons/transport/traffic-roads-fuel/gas-pump/gas-pump-light.svg?v=07f37cf07c6e9426e0d143323d86d341e742c8bebff01df2fdac4577d7ef4903",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
