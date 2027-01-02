export const name="badge";
export const id="dl_39d5de56af8aa5734f00";
export const url=new URL("../icons/people/users-accounts/badge/badge.svg?v=c1637466fc562fdadafe19b42c54c5653bdfef48e1439fcd52256bdafce2a929",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
