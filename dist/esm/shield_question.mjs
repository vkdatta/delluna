export const name="shield_question";
export const id="dl_e06355fa2725765eee41";
export const url=new URL("../icons/security/shields-protection/shield_question/shield_question.svg?v=5835188c0a3713c194169330c22a9288019909f828ec82375c6641b7a078b5e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
