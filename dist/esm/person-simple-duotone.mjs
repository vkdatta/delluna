export const name="person-simple-duotone";
export const id="dl_d3e2a626fd6347aaa319";
export const url=new URL("../icons/people/users-accounts/person-simple/person-simple-duotone.svg?v=ad27f23b78a9e081e5d66e951e4f6cd4a0e1fd7f5c0ce80d3ead2d9ba6b42c7c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
