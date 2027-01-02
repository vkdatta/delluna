export const name="high-density-fill";
export const id="dl_2758fd24b0e2df249fa0";
export const url=new URL("../icons/data-charts/gauges-metrics/high-density/high-density-fill.svg?v=2ce4407b2fb6da66b6abf894c8975b7262bc22a73d810301e4e5f2fd4504c116",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
