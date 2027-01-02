export const name="hand-deposit-bold";
export const id="dl_40c3d7502b1c4d80bff3";
export const url=new URL("../icons/people/hands-gestures/hand-deposit/hand-deposit-bold.svg?v=5064a1e4261112ab5ca14160dca42fe2075730e387c9d6f3d622420b284ffb14",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
