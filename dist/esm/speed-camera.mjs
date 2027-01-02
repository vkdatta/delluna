export const name="speed-camera";
export const id="dl_560ace6248bcaf695327";
export const url=new URL("../icons/data-charts/gauges-metrics/speed-camera/speed-camera.svg?v=c815708985733f8f677c450279e3fe37778faa1a479a8fd9b8bbbb92ce057b63",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
