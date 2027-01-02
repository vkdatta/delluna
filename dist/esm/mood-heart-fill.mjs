export const name="mood-heart-fill";
export const id="dl_8a5dd3a2f5d000178bb3";
export const url=new URL("../icons/people/faces-emotions/mood-heart/mood-heart-fill.svg?v=4602682f1c20cb035ae71747aa6ccf4f1c65b247cca54c1cc4ef9e6731e576d1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
