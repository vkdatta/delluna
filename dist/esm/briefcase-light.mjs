export const name="briefcase-light";
export const id="dl_73821e8b628a42c6a589";
export const url=new URL("../icons/education-work/business-office/briefcase/briefcase-light.svg?v=ebc98e60f5fc01bc1e8579e6272703c2050adf77d6a9dc70f3d229b1bec7a9df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
