export const name="battery-vertical-medium-fill";
export const id="dl_fc49dc40225b42fa92bf";
export const url=new URL("../icons/mobile/battery/battery-vertical-medium/battery-vertical-medium-fill.svg?v=9ad46d9d5aabe1571f23d724a02bafda9849351ae6912755b6b7cd82eb70d3d2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
