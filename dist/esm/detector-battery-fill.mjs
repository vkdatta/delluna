export const name="detector-battery-fill";
export const id="dl_fb8f053f9e885ebd7b0c";
export const url=new URL("../icons/smart-home/sensors-detectors/detector-battery/detector-battery-fill.svg?v=913050b48e3ddb892b78e7f47eb411e77491c7e0ca947250996af6d85e8643e9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
