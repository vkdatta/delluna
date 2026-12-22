export const name="speed-camera";
export const id="dl_560ace6248bcaf695327";
export const url=new URL("../icons/data-charts/gauges-metrics/speed-camera/speed-camera.svg?v=f739baaf7bf8d86929b77151203465c519e58d8a2c4b179d2dadbec5e4db094e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
