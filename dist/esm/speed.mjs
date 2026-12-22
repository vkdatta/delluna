export const name="speed";
export const id="dl_4af6895161e2fe944d19";
export const url=new URL("../icons/data-charts/gauges-metrics/speed/speed.svg?v=fc9badac8b2dbda14afcfd77e7c54a728c72cb9100b05d4a3373c2e4e0da9ae3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
