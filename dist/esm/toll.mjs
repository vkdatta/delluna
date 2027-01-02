export const name="toll";
export const id="dl_5cfb22fc594d0dfca78d";
export const url=new URL("../icons/transport/traffic-roads-fuel/toll/toll.svg?v=85316af10bee77edc5436bf4b6bd6652935760ec61b5a212f14bfa39ce6e2f7d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
