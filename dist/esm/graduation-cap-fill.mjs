export const name="graduation-cap-fill";
export const id="dl_7db4d5a99fc540e5afbf";
export const url=new URL("../icons/education-work/school-learning/graduation-cap/graduation-cap-fill.svg?v=0324f19528344327607dd2ee731d1313f4bb7d40086c81e5c5305c8214a39975",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
