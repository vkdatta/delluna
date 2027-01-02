export const name="chart-polar-fill";
export const id="dl_f2d1788816224ff1a28d";
export const url=new URL("../icons/data-charts/charts/chart-polar/chart-polar-fill.svg?v=7fab1b7996624cda0f13468a58a583acc4143c376670121b1ced1c917eb318b5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
