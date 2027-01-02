export const name="humidity-mid";
export const id="dl_9de41eac8f01fc71fe39";
export const url=new URL("../icons/smart-home/climate-hvac/humidity-mid/humidity-mid.svg?v=6fb1f2ebeeb9f9675fdda3e07f4e77a5d0cfbe17b1fdc1f12887e98199d742b3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
