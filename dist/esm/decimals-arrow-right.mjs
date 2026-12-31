export const name="decimals-arrow-right";
export const id="dl_b93165c2e0fd448c90a8";
export const url=new URL("../icons/arrows/straight/decimals-arrow-right/decimals-arrow-right.svg?v=5d9ed908ae5e7f2e42212fe2514e7472507e44e4bb558d8d4b2ad1d9e5fba37c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
