export const name="number-square-two-thin";
export const id="dl_2a0852e20da641c9a7c9";
export const url=new URL("../icons/math/numbers/number-square-two/number-square-two-thin.svg?v=913f72979eb1e310226b52a923aea4e2fa41469f2d55412817c22ae3fad634b5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
