export const name="face-angry";
export const id="dl_05b37c58c8db4aebbe2c";
export const url=new URL("../icons/people/faces-emotions/face-angry/face-angry.svg?v=11c9b051d5fe2e8002c2ced500308956073eeabe3774ea2c05de977e8fb53972",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
