export const name="bullet-chart-fill";
export const id="dl_3e29e8546b06f7753eae";
export const url=new URL("../icons/data-charts/charts/bullet-chart/bullet-chart-fill.svg?v=8688355dc8c4f8ae7b17666e0d4514f62a3290cad96666a310a4e141da8c37e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
