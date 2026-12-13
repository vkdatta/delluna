export const name="person-simple-swim-duotone";
export const id="dl_bc4b698f2ded437f8811";
export const url=new URL("../icons/people/users-accounts/person-simple-swim/person-simple-swim-duotone.svg?v=59f28be703de3fd78d6583bf14e247997740daf68f581b7986758dc0ccdc7857",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
