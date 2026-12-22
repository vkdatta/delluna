export const name="water-loss-fill";
export const id="dl_ea487f8145117ce62a50";
export const url=new URL("../icons/nature/weather/water-loss/water-loss-fill.svg?v=c7ca8b7b96131f67c58f9aad96ec035f98605ed69c83cb363bd7af78e293be8e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
