export const name="destruction-fill";
export const id="dl_d9cf8b1573d3d3d9e165";
export const url=new URL("../icons/nature/hazards-disasters/destruction/destruction-fill.svg?v=f5033cfcae3f2c1ffff944c875bd8f96e51509717ce006f96dcc3751d716ec86",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
