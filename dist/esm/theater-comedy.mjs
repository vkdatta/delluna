export const name="theater-comedy";
export const id="dl_c8b09e42858bef93a732";
export const url=new URL("../icons/leisure/entertainment-celebration/theater-comedy/theater-comedy.svg?v=1e438a5bcdb482fe700bfeb351cdc3fa887366ca3b5429cac582388c16384509",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
