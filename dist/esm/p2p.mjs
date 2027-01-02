export const name="p2p";
export const id="dl_9403409475ed9c72faf7";
export const url=new URL("../icons/development/code/p2p/p2p.svg?v=e2efbdd5288c7d0217f17efe7fe0ea3f8a4187968f958d625662f54e7b4a08df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
