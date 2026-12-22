export const name="person-simple-hike";
export const id="dl_f6031b801a6a44b2be2c";
export const url=new URL("../icons/people/users-accounts/person-simple-hike/person-simple-hike.svg?v=8115e5ee08c252698326219205e1e8a6b5af0493831b3ab571951fe177bef701",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
