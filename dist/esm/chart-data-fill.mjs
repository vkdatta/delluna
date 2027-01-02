export const name="chart-data-fill";
export const id="dl_179eeeded77562484d78";
export const url=new URL("../icons/data-charts/charts/chart-data/chart-data-fill.svg?v=2b15da94e0b409145b66c4f71dec6fa18f6b56718ffb5e280cffb06e0ac88f1e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
