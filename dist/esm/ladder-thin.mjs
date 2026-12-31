export const name="ladder-thin";
export const id="dl_1238f314a40448008b26";
export const url=new URL("../icons/tools-energy/hand-tools/ladder/ladder-thin.svg?v=645c2522ee65a6d1a57d2388462ae782cdaac4a0c624e653a4d9cf82e6602d49",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
