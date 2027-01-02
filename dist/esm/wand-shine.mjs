export const name="wand-shine";
export const id="dl_4f536c9903d801a1fede";
export const url=new URL("../icons/leisure/entertainment-celebration/wand-shine/wand-shine.svg?v=e8dff8e3e7cc3c13cc8858bdf1816525cdf19e26050c883cea6bd6f01380a542",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
