export const name="face-slightly-smiling";
export const id="dl_a374ab28a6aa40ebbcc7";
export const url=new URL("../icons/people/faces-emotions/face-slightly-smiling/face-slightly-smiling.svg?v=e2c05d90cd6dcbf71fcbc824b4d07b32d3425a2594d8de47f3eaa2d09f7ecede",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
