export const name="mouse-scroll-fill";
export const id="dl_fc73056a6f9c467ab3f6";
export const url=new URL("../icons/devices/computers/mouse-scroll/mouse-scroll-fill.svg?v=93bf24d3a2f8c0ed2588aba7dedb2abb62b1fea29cf80b9dc31f41118d5bab13",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
