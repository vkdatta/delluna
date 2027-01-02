export const name="emoji-nature";
export const id="dl_ce7975ae9cd2e7462abd";
export const url=new URL("../icons/nature/plants-trees/emoji-nature/emoji-nature.svg?v=b25f3e51c63247ded15f8c627015fe7b822d48889308e0ec3f0e632b06549c99",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
