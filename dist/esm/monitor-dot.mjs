export const name="monitor-dot";
export const id="dl_56f2cb4a11c944d880ee";
export const url=new URL("../icons/devices/computers/monitor-dot/monitor-dot.svg?v=153cf2987a1d47ccd45e3c150f0848fb72cf8b182a48fe4fe8d44bd13c92cb07",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
