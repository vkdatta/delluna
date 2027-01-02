export const name="speed-2";
export const id="dl_b08ebf50d91132f68a87";
export const url=new URL("../icons/data-charts/gauges-metrics/speed-2/speed-2.svg?v=2c2143df334e9917082de06b48fdc61bfe2673e6ecd6eddb4013acebfcad3f92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
