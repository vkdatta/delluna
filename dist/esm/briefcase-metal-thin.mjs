export const name="briefcase-metal-thin";
export const id="dl_e5f25e3258da437da031";
export const url=new URL("../icons/education-work/business-office/briefcase-metal/briefcase-metal-thin.svg?v=0f3e39af4592f1bc3f5547458c870a8b7749db829433eedb1c9d5139965d774e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
