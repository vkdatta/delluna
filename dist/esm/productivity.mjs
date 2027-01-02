export const name="productivity";
export const id="dl_c6a16212f19b70fd2e32";
export const url=new URL("../icons/education-work/business-office/productivity/productivity.svg?v=c4d79a04a3d2e6cb2e3cac9f7f246ffaa6dc742d3709da93aa66aeb4374cfdf5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
