export const name="briefcase-thin";
export const id="dl_97751cf85f7f43089388";
export const url=new URL("../icons/education-work/business-office/briefcase/briefcase-thin.svg?v=54d6fa4bdb0857b4d870c4feac2685f0fe2c01bfe45e2365d876db003c43d810",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
