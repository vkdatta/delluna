export const name="hov";
export const id="dl_11e4259f903a8e7f84c6";
export const url=new URL("../icons/transport/traffic-roads-fuel/hov/hov.svg?v=f75327728a835bfc6549b3d907d1fe451239474127cd48d4db39bc7897440fd6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
