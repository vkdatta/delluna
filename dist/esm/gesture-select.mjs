export const name="gesture-select";
export const id="dl_dcebcc5edcbdbb74f5bd";
export const url=new URL("../icons/mobile/gestures-sensors/gesture-select/gesture-select.svg?v=75844c0def13fb7b99fe2aaf0f76c19504e30194ea8296115dd205daa023a16e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
