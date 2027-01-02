export const name="hand-bones";
export const id="dl_2782508959d2cf2fa8d5";
export const url=new URL("../icons/people/hands-gestures/hand-bones/hand-bones.svg?v=098145a1af6ef110f5c5c65c283b1d39c8e5710f5df72acaf59438ee6626c2c2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
