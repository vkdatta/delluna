export const name="face-slightly-frowning";
export const id="dl_443ccb1c8d67491491e2";
export const url=new URL("../icons/people/faces-emotions/face-slightly-frowning/face-slightly-frowning.svg?v=57ed6773893cf4b4535add21560a3407ba43ce907f7803a2259638062a40bb2a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
