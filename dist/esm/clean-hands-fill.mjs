export const name="clean-hands-fill";
export const id="dl_1e052629052e287a2e88";
export const url=new URL("../icons/people/hands-gestures/clean-hands/clean-hands-fill.svg?v=9ee2e2ebe0c8d82d4da1d420c65c0418f995d95a0cef46e1a4a3ba4086989a3f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
