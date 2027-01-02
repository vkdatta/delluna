export const name="leak-remove-fill";
export const id="dl_820d255de6a889a14c5a";
export const url=new URL("../icons/math/operators/leak-remove/leak-remove-fill.svg?v=5a350d25f7cacd1911979bd67dfa40696902c38b98352fa6df684e240b843a15",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
