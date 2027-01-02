export const name="multiline-chart";
export const id="dl_7e0e970748665ef3650e";
export const url=new URL("../icons/data-charts/charts/multiline-chart/multiline-chart.svg?v=8a6ab028ec3cc1ffb8183539a454e05c6b65afc4ba61b3eaf1ab384463c8b23d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
