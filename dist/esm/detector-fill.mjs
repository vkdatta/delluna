export const name="detector-fill";
export const id="dl_b8bdad83ba648b49686c";
export const url=new URL("../icons/smart-home/sensors-detectors/detector/detector-fill.svg?v=e1e7b0335de4cd626a4b2ef897e3e470c7d9258933af7f77d44482d574a12cbf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
