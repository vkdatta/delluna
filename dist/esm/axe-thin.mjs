export const name="axe-thin";
export const id="dl_5e092ffa31c04743bddc";
export const url=new URL("../icons/tools-energy/hand-tools/axe/axe-thin.svg?v=f84bf0ec45b25178952417cd4ee1e2a91030875fed2906674bcfc69070710e7a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
