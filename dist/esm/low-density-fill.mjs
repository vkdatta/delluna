export const name="low-density-fill";
export const id="dl_6a4143d39e76d1642f7b";
export const url=new URL("../icons/data-charts/gauges-metrics/low-density/low-density-fill.svg?v=cd61fb3226c81d7d932570730bd1a16e93bbab1ff1fa18f2ebcbc99e95cefff6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
