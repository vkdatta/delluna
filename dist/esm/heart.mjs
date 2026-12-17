export const name="heart";
export const id="dl_33e12c3fd90146d0b7e3";
export const url=new URL("../icons/symbols/ratings-favorites/heart/heart.svg?v=c7b6ff22b707d35e0e1de94f9283f78522991019327acddaff2c9f3881d9f695",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
