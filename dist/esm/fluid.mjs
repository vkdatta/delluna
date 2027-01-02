export const name="fluid";
export const id="dl_54b417dd10af69074524";
export const url=new URL("../icons/health-medical/medical-care/fluid/fluid.svg?v=6badcbd66a19817fb11ee0c1db763308b069f03f6f64cdf01fd3ab6006dd18c7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
