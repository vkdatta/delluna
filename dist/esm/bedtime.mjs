export const name="bedtime";
export const id="dl_35d764187196c4eb068f";
export const url=new URL("../icons/nature/weather/bedtime/bedtime.svg?v=d8a5fe1a207df4d3528fdcea71fb55cb1281f8328bbc5a6639444e1254bd09ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
