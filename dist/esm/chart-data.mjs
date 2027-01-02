export const name="chart-data";
export const id="dl_a44d014938ff8768f5bd";
export const url=new URL("../icons/data-charts/charts/chart-data/chart-data.svg?v=a53a502796f43e326dc41cfce6747278606122eed34bb547e8b625dcfd46733f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
