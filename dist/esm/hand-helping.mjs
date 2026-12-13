export const name="hand-helping";
export const id="dl_8f63b8600ada4d209218";
export const url=new URL("../icons/people/hands-gestures/hand-helping/hand-helping.svg?v=f1f5510f0d63dfa5b3a6ffffba52ad714a3ffbcbdfd97139b0708c839f28390d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
