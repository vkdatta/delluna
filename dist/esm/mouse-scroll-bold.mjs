export const name="mouse-scroll-bold";
export const id="dl_163036040db143dba567";
export const url=new URL("../icons/devices/computers/mouse-scroll/mouse-scroll-bold.svg?v=c948bcd02c7b096b8f7337fd417120a430c8ff9a0d7fda7dcf4890dc56b312da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
