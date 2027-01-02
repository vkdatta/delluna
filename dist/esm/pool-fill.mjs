export const name="pool-fill";
export const id="dl_12898f4dd2840cc7d3db";
export const url=new URL("../icons/leisure/sports/pool/pool-fill.svg?v=108ccf3f2f7f43a7205d9ca5f78410d15d6be676e1300e7ec624a08841ba67e8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
