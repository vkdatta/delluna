export const name="arrows-down-up-thin";
export const id="dl_723d168d63df4ff2b28c";
export const url=new URL("../icons/arrows/swap-sync/arrows-down-up/arrows-down-up-thin.svg?v=978b0b2d514e49666b91950abbb3b18e3c357bdc5c0576cc341395337981d79a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
