export const name="chart-pie-thin";
export const id="dl_fdaaf415b22c435e8b24";
export const url=new URL("../icons/data-charts/charts/chart-pie/chart-pie-thin.svg?v=928ed291ed9cae629b39dde7fdf086d4762b08f64686c8276649c4d5dbe02acb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
