export const name="mouse-scroll";
export const id="dl_03c327b6fb724562bd21";
export const url=new URL("../icons/devices/computers/mouse-scroll/mouse-scroll.svg?v=149239f4232de73e1fd4c2054d9996fafcc34dea37116c6eb299250847fd2c19",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
