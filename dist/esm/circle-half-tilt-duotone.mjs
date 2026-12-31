export const name="circle-half-tilt-duotone";
export const id="dl_ac37c0783034468581de";
export const url=new URL("../icons/shapes/basic-shapes/circle-half-tilt/circle-half-tilt-duotone.svg?v=563152f7f1b0a87a4ace2e7f30b897a22a727c3cd2a379ab5af6b2e1502bc04e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
