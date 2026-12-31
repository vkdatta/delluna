export const name="identity-platform";
export const id="dl_f42c55c2a94450ec2d45";
export const url=new URL("../icons/development/code/identity-platform/identity-platform.svg?v=f38b291ef80679e811050faab927e02bd4d4d01b4f08ad883a918a1c4ba699c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
