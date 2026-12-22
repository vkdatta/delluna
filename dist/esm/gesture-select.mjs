export const name="gesture-select";
export const id="dl_dcebcc5edcbdbb74f5bd";
export const url=new URL("../icons/mobile/gestures-sensors/gesture-select/gesture-select.svg?v=bcaa6848a437439f3471eef5dbf88f8d68b0f43478aac8d31564b1eccbc5c010",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
