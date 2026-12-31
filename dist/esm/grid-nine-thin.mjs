export const name="grid-nine-thin";
export const id="dl_f1a44169ba39469aaf43";
export const url=new URL("../icons/text-editing/tables/grid-nine/grid-nine-thin.svg?v=3081dd093e54d825810443d32a9b2efa4482583da3fe17b9d40e17da528b4383",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
