export const name="chart-pie-duotone";
export const id="dl_e4d800d68eee449db1a2";
export const url=new URL("../icons/data-charts/charts/chart-pie/chart-pie-duotone.svg?v=0b6905593d0e047afb6cfab4f9e87399ea62990a5425b5ed208703ee48c12522",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
