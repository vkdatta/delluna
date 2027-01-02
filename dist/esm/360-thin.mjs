export const name="360-thin";
export const id="dl_ebda11358167444ba648";
export const url=new URL("../icons/math/numbers/360/360-thin.svg?v=cb832cdef564b0d1d5da234104fe785ef585f97b255321cc6715c6aad2a84d02",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
