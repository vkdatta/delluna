export const name="hand-swipe-left-light";
export const id="dl_7459e3af74c645379bf3";
export const url=new URL("../icons/people/hands-gestures/hand-swipe-left/hand-swipe-left-light.svg?v=f90d4036eff6095d58f2f6edf8125a8be0e384ee85f48c9ae5ce120d5a41719a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
