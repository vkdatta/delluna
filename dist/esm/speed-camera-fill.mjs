export const name="speed-camera-fill";
export const id="dl_ee5b36d940525dab5142";
export const url=new URL("../icons/data-charts/gauges-metrics/speed-camera/speed-camera-fill.svg?v=41c4b9e4b7953d84c1480423434ec9bde0ec87ffe305cdbc80432c42bbf6c50b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
