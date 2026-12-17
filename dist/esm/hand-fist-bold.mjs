export const name="hand-fist-bold";
export const id="dl_a6206b2af9ef4c06be75";
export const url=new URL("../icons/people/hands-gestures/hand-fist/hand-fist-bold.svg?v=1befdd2c7ef56425d3574f9eb00104b4030e9814d67e33464d4fe6bda7a1a3d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
