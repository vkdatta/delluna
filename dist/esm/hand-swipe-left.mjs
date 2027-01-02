export const name="hand-swipe-left";
export const id="dl_d85476c18f79407bbbbe";
export const url=new URL("../icons/people/hands-gestures/hand-swipe-left/hand-swipe-left.svg?v=dc8305cc822c4d1015ffddefaf1af238501ee86b7e7d70f1cdf34a48c51db980",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
