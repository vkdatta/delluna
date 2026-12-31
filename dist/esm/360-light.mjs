export const name="360-light";
export const id="dl_c1771f7f7a8a42d7a68f";
export const url=new URL("../icons/math/numbers/360/360-light.svg?v=bb4e0110accd9e9d0000fa78f236b9a48f80f4f7b6af31239cae12b8086fcf42",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
