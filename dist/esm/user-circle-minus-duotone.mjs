export const name="user-circle-minus-duotone";
export const id="dl_e61c883db422fbc508f9";
export const url=new URL("../icons/people/users-accounts/user-circle-minus/user-circle-minus-duotone.svg?v=45d5ee008a692a87d61e7897e27ac7a9b07fa69b2f3a195c283003c7f7e3c731",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
