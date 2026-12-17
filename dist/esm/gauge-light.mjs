export const name="gauge-light";
export const id="dl_2a55aa45c7694720923c";
export const url=new URL("../icons/data-charts/gauges-metrics/gauge/gauge-light.svg?v=5aa3f85db15d91f654f6751652fe9db696aac2c5c428b343ad57ece596ddf699",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
