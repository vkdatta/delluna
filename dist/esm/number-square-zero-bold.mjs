export const name="number-square-zero-bold";
export const id="dl_359b08f33ca148258d8a";
export const url=new URL("../icons/math/numbers/number-square-zero/number-square-zero-bold.svg?v=1c16d8d27ea0d9330b263e1c4a8e101a7a6e76066054371a5aab2243c4df1a38",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
