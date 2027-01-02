export const name="auto-awesome-motion-fill";
export const id="dl_4d8a06a5e2a6cedf39bd";
export const url=new URL("../icons/symbols/ratings-favorites/auto-awesome-motion/auto-awesome-motion-fill.svg?v=40f743104dcb8e58c20717cada6e03da1254d8810fb05292a7e50241d0f9cc87",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
