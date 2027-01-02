export const name="ev-shadow-fill";
export const id="dl_22f4c032cab0bca545cf";
export const url=new URL("../icons/transport/traffic-roads-fuel/ev-shadow/ev-shadow-fill.svg?v=4a7ccd84ccbc04cc81362a94f7c70754d032781246475b38cfde83f74928f7d1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
