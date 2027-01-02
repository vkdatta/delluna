export const name="detector-status";
export const id="dl_853564a685d3cc2e4d8f";
export const url=new URL("../icons/smart-home/sensors-detectors/detector-status/detector-status.svg?v=f3327261fcacaa4de3ebc10b5963ac725f656737e62090a9a3cf93b6f8d4b3c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
