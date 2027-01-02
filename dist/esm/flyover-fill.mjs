export const name="flyover-fill";
export const id="dl_7284be58c45ac7896104";
export const url=new URL("../icons/transport/traffic-roads-fuel/flyover/flyover-fill.svg?v=532c57653f22f30ef6e4238c335d15d4d3259c590f58440e3499c77b548acb8c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
