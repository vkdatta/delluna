export const name="antigravity-fill";
export const id="dl_437b25c90c8e65a38b2d";
export const url=new URL("../icons/nature/space-landscape-fire/antigravity/antigravity-fill.svg?v=80e5115a57214cde5e8f6e6b4a9824b980e41036ddfc617aea406f6ed79e9ffe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
