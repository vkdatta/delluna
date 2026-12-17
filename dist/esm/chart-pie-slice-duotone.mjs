export const name="chart-pie-slice-duotone";
export const id="dl_611c0b424fab45b49c30";
export const url=new URL("../icons/data-charts/charts/chart-pie-slice/chart-pie-slice-duotone.svg?v=17cc2863e8f8c219ed0e854a62cdbb31ebfa12a71cf7e462f2e3ed53ef029f4d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
