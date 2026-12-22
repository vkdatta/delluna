export const name="hand-waving-duotone";
export const id="dl_99b61f1f274b41e2962f";
export const url=new URL("../icons/people/hands-gestures/hand-waving/hand-waving-duotone.svg?v=1c1aa0fb7424e356d820f1c38ee77a6dc8f6abdbb8b7ebd46d9a0b5df66cc9e7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
