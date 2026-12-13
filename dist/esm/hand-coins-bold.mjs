export const name="hand-coins-bold";
export const id="dl_a3578ce007db4d98ba0a";
export const url=new URL("../icons/people/hands-gestures/hand-coins/hand-coins-bold.svg?v=81058a8692312bcf589c59d8c80df504a59a93d90838146c52c7c1360d7df9c7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
