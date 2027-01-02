export const name="process-chart-fill";
export const id="dl_2f9f6f727c0393e4b90f";
export const url=new URL("../icons/data-charts/charts/process-chart/process-chart-fill.svg?v=8197f0c4dd49b3933b757a38f0e2c722c44c44df10e71638e22b1664b700a9ed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
