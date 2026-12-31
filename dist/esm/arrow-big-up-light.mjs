export const name="arrow-big-up-light";
export const id="dl_f844e1e8fc6c47f69e57";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-up/arrow-big-up-light.svg?v=f54337f8e95f0885ec40bde858eefd0b872bec49ae278773af3bbd606427366f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
