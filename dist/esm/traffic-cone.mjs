export const name="traffic-cone";
export const id="dl_6da3c2b2972a40b99ba4";
export const url=new URL("../icons/transport/traffic-roads-fuel/traffic-cone/traffic-cone.svg?v=cbab184426f2ce71912567e61d14d1db369fa2b0e49c3c4753ebc3d7b4ce9857",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
