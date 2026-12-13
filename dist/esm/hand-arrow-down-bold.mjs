export const name="hand-arrow-down-bold";
export const id="dl_6af6cf15bd3a498a9476";
export const url=new URL("../icons/people/hands-gestures/hand-arrow-down/hand-arrow-down-bold.svg?v=317a5571fc0d41fbd38dd976418f114acb4f8e047936bd3ec11d641259925059",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
