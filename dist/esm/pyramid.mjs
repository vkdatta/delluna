export const name="pyramid";
export const id="dl_22d280d58bed4305b184";
export const url=new URL("../icons/shapes/basic-shapes/pyramid/pyramid.svg?v=0501fe9c8118e8a6553decb481a33b7813a0ad1df42d49af2c77554e6b637eaa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
