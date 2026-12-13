export const name="badge-euro";
export const id="dl_c3fd940a1e25429eada7";
export const url=new URL("../icons/people/users-accounts/badge-euro/badge-euro.svg?v=50a6b65b28c30d66fb9213b13f643a3197a5891dca9c5c23d6acd4ae6610cb60",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
