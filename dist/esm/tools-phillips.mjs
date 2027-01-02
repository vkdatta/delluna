export const name="tools-phillips";
export const id="dl_0e527b9bf815eddbb86b";
export const url=new URL("../icons/tools-energy/hand-tools/tools-phillips/tools-phillips.svg?v=abf568ab3a55f78786f4a74ba6a80e4549dc9766fefb677068ce6e5de51def0c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
