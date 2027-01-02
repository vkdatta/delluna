export const name="sensor-window";
export const id="dl_a9290c739799a2b425a2";
export const url=new URL("../icons/smart-home/sensors-detectors/sensor-window/sensor-window.svg?v=40018f94ea4ba4facb4e0d42b1c9f541c75437737be69492e546ecc1dbdc9fca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
