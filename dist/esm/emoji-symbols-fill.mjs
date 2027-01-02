export const name="emoji-symbols-fill";
export const id="dl_7b68411488e2607e31c5";
export const url=new URL("../icons/shapes/basic-shapes/emoji-symbols/emoji-symbols-fill.svg?v=6b61b49a9e510977172e43e95dd4287c8f255daa28322957c2fd92f939183f41",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
