export const name="identification-card";
export const id="dl_71670481f0ab414090e4";
export const url=new URL("../icons/people/users-accounts/identification-card/identification-card.svg?v=be9c729c7a8d0de193c513a0524fdccc8b16716f35531c2b28235307d7e7e8bf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
