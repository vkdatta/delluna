export const name="shield-question-mark";
export const id="dl_e8d66761ce6a40fe8a4e";
export const url=new URL("../icons/security/shields-protection/shield-question-mark/shield-question-mark.svg?v=c159acb6ea5a9a48d29dd41ab77e5074b4e4c2576a718ee19362b3e2cdee1ef8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
