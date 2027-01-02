export const name="area-chart-fill";
export const id="dl_d61ef6132b82e04a017e";
export const url=new URL("../icons/data-charts/charts/area-chart/area-chart-fill.svg?v=3e972c3612b7e2190d7a6580b939fe2f75b5bea59f1e5989f245e51c5ec15b69",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
