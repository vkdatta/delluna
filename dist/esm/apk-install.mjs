export const name="apk-install";
export const id="dl_ebb947bb1702243a7efb";
export const url=new URL("../icons/mobile/apps/apk-install/apk-install.svg?v=55aaeca20eebe03857d4cf69e30d35968d3061e32ecce1543cc1e17d8470ae78",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
