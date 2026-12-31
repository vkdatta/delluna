export const name="logout";
export const id="dl_dafbbc02e84e6cb746a5";
export const url=new URL("../icons/ui/actions/logout/logout.svg?v=924064956808369d0101e5e3a75665fe9d82571a83843d224e692e10a82c35ee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
