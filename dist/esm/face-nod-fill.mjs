export const name="face-nod-fill";
export const id="dl_03231e1f2013d112fb4f";
export const url=new URL("../icons/people/faces-emotions/face-nod/face-nod-fill.svg?v=8886d0fe68a4fa5bad2f477f8c55627a7da67dfe5ca42439ec1100adc4f92a8b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
