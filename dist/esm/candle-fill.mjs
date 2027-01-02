export const name="candle-fill";
export const id="dl_e2105e32be88dc2b0f21";
export const url=new URL("../icons/smart-home/lighting/candle/candle-fill.svg?v=78750ea277e0c559a5b9552607f1c8fd77cdc39b3e7cb335ef26133f6b3737e7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
