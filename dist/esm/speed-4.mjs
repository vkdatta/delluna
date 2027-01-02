export const name="speed-4";
export const id="dl_e501867405faebf7c02f";
export const url=new URL("../icons/data-charts/gauges-metrics/speed-4/speed-4.svg?v=ef72a6157402787f2e22277cae429df05db115f2a7875622a81ee1ade5fe3c9e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
