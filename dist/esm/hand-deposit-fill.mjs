export const name="hand-deposit-fill";
export const id="dl_355c280dce7a49228af4";
export const url=new URL("../icons/people/hands-gestures/hand-deposit/hand-deposit-fill.svg?v=62f884d6a1b2decc87babb40283cd44ceb003f586d6ab5afc10d442c1f4aa2d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
