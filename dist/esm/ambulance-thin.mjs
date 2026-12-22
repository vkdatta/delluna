export const name="ambulance-thin";
export const id="dl_5d6bfd22cb71447f907f";
export const url=new URL("../icons/health-medical/medical-care/ambulance/ambulance-thin.svg?v=c18c6f98892d2058e5f4395e5ab29ec5dcb859e4380a499bb1d96710b413d31b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
