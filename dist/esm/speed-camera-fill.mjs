export const name="speed-camera-fill";
export const id="dl_ee5b36d940525dab5142";
export const url=new URL("../icons/data-charts/gauges-metrics/speed-camera/speed-camera-fill.svg?v=e74ab730d386ee4876945cbd1fab898f2af656458dde89a5c3dbe9db45849c4d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
