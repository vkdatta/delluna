export const name="id-card-lanyard";
export const id="dl_8375003532fc42489652";
export const url=new URL("../icons/people/users-accounts/id-card-lanyard/id-card-lanyard.svg?v=c5f38a26d73a6c8408ed78d0eb115cf147f211dc9874bdeb2703d981db7d6b05",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
