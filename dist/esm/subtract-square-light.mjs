export const name="subtract-square-light";
export const id="dl_b4d864450485f2b14dd0";
export const url=new URL("../icons/math/functions-calculus/subtract-square/subtract-square-light.svg?v=e4d3218ec4725858abe0ce704f6ed4999351140bef1574e63f0ed671c25cbb55",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
