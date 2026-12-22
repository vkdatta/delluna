export const name="no-business";
export const id="dl_68ab27ce05bc48729f21";
export const url=new URL("../icons/education-work/business-office/no-business/no-business.svg?v=629bdcb83b584d9293edeba5509f87b7c39f3360447fcd2f8d3d695e2a7e63f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
