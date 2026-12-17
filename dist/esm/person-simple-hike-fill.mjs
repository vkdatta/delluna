export const name="person-simple-hike-fill";
export const id="dl_18b03b71818b42f8a56a";
export const url=new URL("../icons/people/users-accounts/person-simple-hike/person-simple-hike-fill.svg?v=bafe2d03fffcbbc99ac3680a5599e1ea35e34e735de42e7f6d741b29135202d9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
