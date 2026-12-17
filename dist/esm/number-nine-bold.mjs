export const name="number-nine-bold";
export const id="dl_547104ff665440fb8d35";
export const url=new URL("../icons/math/numbers/number-nine/number-nine-bold.svg?v=7207f1cfc24c36baaa304f7e3c5e3d79f1173d49b7041aaee2b3b7b85ac068c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
