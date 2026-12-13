export const name="face-grinning";
export const id="dl_d8ca2443b3f44ca69881";
export const url=new URL("../icons/people/faces-emotions/face-grinning/face-grinning.svg?v=a95bf430e7510f2aa7e168a0defdcd0534c8b09fd1857e22fc0c9c48466c5470",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
