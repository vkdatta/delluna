export const name="badge-japanese-yen";
export const id="dl_91276232931448d893c2";
export const url=new URL("../icons/people/users-accounts/badge-japanese-yen/badge-japanese-yen.svg?v=ee2f458707fa337393e604ce9f54aa617d6d0f610443f5d66515a945697b478b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
