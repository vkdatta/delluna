export const name="smiley-content";
export const id="dl_51c80c2a5e0f2f0050d9";
export const url=new URL("../icons/people/faces-emotions/smiley-content/smiley-content.svg?v=2f218dabedc45d335404ec4274f54ceae056787b23090f1cdccfed413ea8a91c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
