export const name="hand-swipe-right-bold";
export const id="dl_2669ba77543b43babf54";
export const url=new URL("../icons/people/hands-gestures/hand-swipe-right/hand-swipe-right-bold.svg?v=8f41c9d01eef6e567a16560192757a0023918027b1d0a7bd3b50ff175147d1ed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
