export const name="arrows-out-line-horizontal-duotone";
export const id="dl_0a2e42ba0ce949168e50";
export const url=new URL("../icons/arrows/swap-sync/arrows-out-line-horizontal/arrows-out-line-horizontal-duotone.svg?v=502f6d6983c56d51d795a0b6ad132959d742b43005df750f326d8a86aa0ec1f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
