export const name="rest-area";
export const id="dl_6ecd3219f337b0204268";
export const url=new URL("../icons/transport/traffic-roads-fuel/rest-area/rest-area.svg?v=8791b3f3c277d14dbe1892bfb925e6a4823ca0e7059c45090c25320bdefcccd1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
