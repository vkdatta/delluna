export const name="minus-square-thin";
export const id="dl_8592c80918ff454fb8d1";
export const url=new URL("../icons/math/operators/minus-square/minus-square-thin.svg?v=494eaae5f9f10e31e250784171d2c9de129e66a7a0b6fb19121241140317c031",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
