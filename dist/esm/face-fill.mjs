export const name="face-fill";
export const id="dl_5f20bd8635d8a3e00a7a";
export const url=new URL("../icons/people/faces-emotions/face/face-fill.svg?v=00fb3b319fa39be9173accd7a05f9ca82d088e53a5c1abd053fcef397970f691",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
