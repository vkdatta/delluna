export const name="nest_display_max";
export const id="dl_0a8a69d3500c73bf8115";
export const url=new URL("../icons/smart-home/nest-devices/nest_display_max/nest_display_max.svg?v=13e4a274532ac0008c8e870b3f290abb298a427a47955ec5c90ef644dd5c9417",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
