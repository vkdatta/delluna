export const name="speed";
export const id="dl_4af6895161e2fe944d19";
export const url=new URL("../icons/data-charts/gauges-metrics/speed/speed.svg?v=e2569ba835b20721dd9bd3dd04754634fe8b2a44f568479b089771895ea8b16b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
