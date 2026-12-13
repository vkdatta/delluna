export const name="scan-barcode";
export const id="dl_864da198b5db45839cd2";
export const url=new URL("../icons/devices/scanning/scan-barcode/scan-barcode.svg?v=d77acc25278f1a42eb2d0daa13288863f641ffb3880d88294a3593a97d2dd682",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
