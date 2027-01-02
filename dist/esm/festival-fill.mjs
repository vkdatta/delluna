export const name="festival-fill";
export const id="dl_aefa6726770905523e98";
export const url=new URL("../icons/leisure/entertainment-celebration/festival/festival-fill.svg?v=15f30dc983fa20b85e9f3cb90e10f551d640b919eae4655f514c3879ffddb5d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
