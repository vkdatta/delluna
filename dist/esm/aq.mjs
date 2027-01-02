export const name="aq";
export const id="dl_9499a9c3918212a1714e";
export const url=new URL("../icons/nature/weather/aq/aq.svg?v=26d3433a7069bfa33569ad4840c0d311a56f0a607d80efded0a6fb146c5042ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
