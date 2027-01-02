export const name="blood-pressure-fill";
export const id="dl_fce65f9e631d67ffad52";
export const url=new URL("../icons/health-medical/medical-care/blood-pressure/blood-pressure-fill.svg?v=2b614722eca5dd2d0ca0c52d0410bdbe56c7a0015780c4665864979a03d85a1b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
