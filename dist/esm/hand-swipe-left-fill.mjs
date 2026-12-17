export const name="hand-swipe-left-fill";
export const id="dl_2a5b6e090883459e9c05";
export const url=new URL("../icons/people/hands-gestures/hand-swipe-left/hand-swipe-left-fill.svg?v=67d5fe1d2c3082a736611479bad281fee61eb2ae04d57352f291990a6f93bf09",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
