export const name="ambulance-light";
export const id="dl_d6120f724f2143bbb8fd";
export const url=new URL("../icons/health-medical/medical-care/ambulance/ambulance-light.svg?v=67e77e9890ab79f0dfd8934b6ac49670eadc2632982e8ccc0d065d85989280a7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
