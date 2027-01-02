export const name="analytics-fill";
export const id="dl_c6989bc9910179a7cad1";
export const url=new URL("../icons/data-charts/charts/analytics/analytics-fill.svg?v=222a11c8bde634324e52037156ab44a06d93d133ba8bcbb84833f7bcef9fadc9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
