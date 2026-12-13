export const name="ambulance-fill";
export const id="dl_5d2732a254f74afdaf05";
export const url=new URL("../icons/health-medical/medical-care/ambulance/ambulance-fill.svg?v=afc645c8c705e1fed43b8a39111b56457915899c41280fa3a175cb2db5e296c9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
