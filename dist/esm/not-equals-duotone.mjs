export const name="not-equals-duotone";
export const id="dl_c64b88fa96154c60ba7a";
export const url=new URL("../icons/math/operators/not-equals/not-equals-duotone.svg?v=987284067e4923cc0e31b7b85577de12b094f4fe266689d6b29f90b57c5b6581",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
