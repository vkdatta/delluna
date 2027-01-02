export const name="person-bold";
export const id="dl_1339082097344b35a9a3";
export const url=new URL("../icons/people/users-accounts/person/person-bold.svg?v=c62ac994e4949ed3ca8f4fe60ddceac055f2e9595715da3eb338cc91036a536e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
