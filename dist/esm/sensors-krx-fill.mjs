export const name="sensors-krx-fill";
export const id="dl_4e5ffdeeece31485b916";
export const url=new URL("../icons/smart-home/sensors-detectors/sensors-krx/sensors-krx-fill.svg?v=81d58f8f8faa41e70b0b25e498e8e98cb41d5684a9c5be8998c6a45043e31a77",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
