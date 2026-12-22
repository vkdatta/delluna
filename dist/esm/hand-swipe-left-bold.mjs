export const name="hand-swipe-left-bold";
export const id="dl_3b06ce08f0fc47e0add3";
export const url=new URL("../icons/people/hands-gestures/hand-swipe-left/hand-swipe-left-bold.svg?v=a5e9cfc3475c4f6ef8af7fe3e1de1b8ef6ccac1c8c8927b56d2ce3e9f051f06e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
