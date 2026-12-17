export const name="person-simple-circle-fill";
export const id="dl_aa161c14ca2248589866";
export const url=new URL("../icons/people/users-accounts/person-simple-circle/person-simple-circle-fill.svg?v=f3c6cb588cb094c568e92fd4c117f122d66b86e2ef2988c3fbc6c2d5a8770fe4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
