export const name="dangerous";
export const id="dl_e105a0513da57300b244";
export const url=new URL("../icons/ui/status-alerts/dangerous/dangerous.svg?v=d0a6879a958dca43e56e408599af4fba8f37803d4a45501b3939cbab24f53087",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
