export const name="flood";
export const id="dl_39212159d93f17007ff4";
export const url=new URL("../icons/nature/weather/flood/flood.svg?v=5b34af681327438b0e2318442f413cbb253596a1d6cbc7c91856af5d5f6b08f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
