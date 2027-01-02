export const name="cognition";
export const id="dl_62066072276a5f8c4cb1";
export const url=new URL("../icons/health-medical/anatomy-specialties/cognition/cognition.svg?v=7aecb8d26fe9396d0aa635069846e58173fb82b60e030a9c4b4a05174dd06a74",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
