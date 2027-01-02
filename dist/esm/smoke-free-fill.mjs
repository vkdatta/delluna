export const name="smoke-free-fill";
export const id="dl_5ed2ef8df25aa01ca637";
export const url=new URL("../icons/smart-home/sensors-detectors/smoke-free/smoke-free-fill.svg?v=be0e74405573c4ead421866f66b260bda55ca3117c478b81387934e97d43a733",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
