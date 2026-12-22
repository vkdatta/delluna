export const name="arrows-vertical-bold";
export const id="dl_19e0bc935a8a4b86a478";
export const url=new URL("../icons/arrows/swap-sync/arrows-vertical/arrows-vertical-bold.svg?v=6f80b1d1e7d42673f6897ca8db47cc25eb91f3b673a9f0c188163cc18cd60b7e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
