export const name="hand-heart-duotone";
export const id="dl_a534e690e07b477fb192";
export const url=new URL("../icons/people/hands-gestures/hand-heart/hand-heart-duotone.svg?v=58773db78b71504d7b74eb25caa788d7ac2cb9f16bfdd985fc2c46e97fe55b9b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
