export const name="scissors";
export const id="dl_298000f037314a6da436";
export const url=new URL("../icons/tools-energy/hand-tools/scissors/scissors.svg?v=40b45f8de5c2c193436a22cac3827584b0d9acc6be875b0032d0d4685798ed19",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
