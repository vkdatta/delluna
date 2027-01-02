export const name="toll-fill";
export const id="dl_550196c0e3208a5eb93a";
export const url=new URL("../icons/transport/traffic-roads-fuel/toll/toll-fill.svg?v=510f3d3e820a49586e76cda7dec136baf3691a71072a841a91a1859f3d98d1fc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
