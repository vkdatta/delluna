export const name="transit-enterexit-fill";
export const id="dl_f9374d4746746bb8ea51";
export const url=new URL("../icons/transport/public-transit/transit-enterexit/transit-enterexit-fill.svg?v=99179c957d4cfdb2de50dccfaac5f2c303ae77a220f4696e2b4b0c222ca05425",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
