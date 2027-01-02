export const name="smiley-satisfied-fill";
export const id="dl_390fca5c69f283d7ef4e";
export const url=new URL("../icons/people/faces-emotions/smiley-satisfied/smiley-satisfied-fill.svg?v=c25b77a2a36bf00b14110b80c4890e27dd8145a7bad10301d91463b1d09846c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
