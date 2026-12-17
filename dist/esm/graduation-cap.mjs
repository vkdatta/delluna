export const name="graduation-cap";
export const id="dl_d0c3249a241d43c49bbf";
export const url=new URL("../icons/education-work/school-learning/graduation-cap/graduation-cap.svg?v=aabd5532ae9d77354bc5d18509c2bca647ca1ce3013231b977236f8853df1f13",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
