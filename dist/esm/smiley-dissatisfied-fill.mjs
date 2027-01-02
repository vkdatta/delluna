export const name="smiley-dissatisfied-fill";
export const id="dl_9a2a42b3c9aa20f4b793";
export const url=new URL("../icons/people/faces-emotions/smiley-dissatisfied/smiley-dissatisfied-fill.svg?v=55314bba5bf6625c99f3f6b1d3956922c7cc4df6d520d6d4103305939da5d51c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
