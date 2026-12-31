export const name="identification-badge";
export const id="dl_0c0394ae85de4dbf8ad6";
export const url=new URL("../icons/people/users-accounts/identification-badge/identification-badge.svg?v=cce465f6364cddc18200be69199ddc0e9c2d167afc536376e140f4f216e2769c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
