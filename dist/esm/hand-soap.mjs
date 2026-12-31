export const name="hand-soap";
export const id="dl_2956835b6db54683b3e1";
export const url=new URL("../icons/people/hands-gestures/hand-soap/hand-soap.svg?v=51f1f3af26ac17be070651d8348cf867c17a46de53426dd955168b1f39f5dfea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
