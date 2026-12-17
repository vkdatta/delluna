export const name="person-arms-spread-duotone";
export const id="dl_d1bc2c77dfde4f9ebdd6";
export const url=new URL("../icons/people/users-accounts/person-arms-spread/person-arms-spread-duotone.svg?v=92de704ee39c74b83593d01f1c498aa208dad20655f8f947608e87e2c3854b50",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
