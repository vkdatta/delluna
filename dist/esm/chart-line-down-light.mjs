export const name="chart-line-down-light";
export const id="dl_bd80847d9d1e44e5a39c";
export const url=new URL("../icons/data-charts/charts/chart-line-down/chart-line-down-light.svg?v=3cbd0efcffbf1057c35bf9a71d6f55a9f29e3baa6d2886c36b98c689f767ebbb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
