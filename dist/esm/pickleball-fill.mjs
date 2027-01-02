export const name="pickleball-fill";
export const id="dl_72d158ea986bc872756d";
export const url=new URL("../icons/leisure/sports/pickleball/pickleball-fill.svg?v=3047d7028ba1899ca6dda9ccc19d313492a37b88acd34286f20c51cfd43066bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
