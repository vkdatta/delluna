export const name="hand-grabbing-fill";
export const id="dl_8ebc859e5e6b47c0a4ad";
export const url=new URL("../icons/people/hands-gestures/hand-grabbing/hand-grabbing-fill.svg?v=df9ace3ad62fe54f8f876b140c2824a7cf1ae55a087cd31649f3c562e465a39b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
