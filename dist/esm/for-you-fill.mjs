export const name="for-you-fill";
export const id="dl_e53933365ed4a15deaae";
export const url=new URL("../icons/symbols/ratings-favorites/for-you/for-you-fill.svg?v=c810b1a8faf9e6503fc7466757eadc14a5c20c6d2e4c0c31dbcd253518f355f9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
