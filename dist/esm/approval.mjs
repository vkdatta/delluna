export const name="approval";
export const id="dl_bab8ed446ad233daa219";
export const url=new URL("../icons/education-work/legal-approval/approval/approval.svg?v=7a191e08812685ed7a8f3d5086b18d59ae422c23000939a1420aeda035791b60",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
