export const name="hand-coins-thin";
export const id="dl_e74461c8a4394b3f885c";
export const url=new URL("../icons/people/hands-gestures/hand-coins/hand-coins-thin.svg?v=c2f82e4367cc072b7fe0f36362fa33a781474d0de9afc0be42cbfe41bcaa5619",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
