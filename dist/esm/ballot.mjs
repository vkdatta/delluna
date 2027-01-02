export const name="ballot";
export const id="dl_49e269be81fcc05db233";
export const url=new URL("../icons/education-work/legal-approval/ballot/ballot.svg?v=57a73c8ba223438f4ad7c3f71e5749bf687f2d907c8598b8a6be823e76eccb62",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
