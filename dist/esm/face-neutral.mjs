export const name="face-neutral";
export const id="dl_2d0b6b9800434e7a8f5b";
export const url=new URL("../icons/people/faces-emotions/face-neutral/face-neutral.svg?v=0440101eb868a907dc4fdef621f30889c9e9dfa33a804bfde0c88c59efc192d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
