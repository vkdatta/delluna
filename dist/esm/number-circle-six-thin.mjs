export const name="number-circle-six-thin";
export const id="dl_3451a4a62ab340318a87";
export const url=new URL("../icons/math/numbers/number-circle-six/number-circle-six-thin.svg?v=d0005c2e09d72bf0015cf1e4236ee9546b582d98898b93249191c10afda5daa1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
