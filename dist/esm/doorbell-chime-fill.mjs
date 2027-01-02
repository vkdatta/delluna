export const name="doorbell-chime-fill";
export const id="dl_6c2f3dac72f824b3a1a0";
export const url=new URL("../icons/smart-home/sensors-detectors/doorbell-chime/doorbell-chime-fill.svg?v=3be4a4ba3f33089caf5d341d5ac7382559c4782ae3880dd2fa7eeee7c315f9ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
