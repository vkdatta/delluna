export const name="number-circle-three-bold";
export const id="dl_b20e1352aa8c4be194b4";
export const url=new URL("../icons/math/numbers/number-circle-three/number-circle-three-bold.svg?v=dca0abbe4ab5f2c7d53cc0e5e4c5e64be3402a579dbac14036e0c156478d776b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
