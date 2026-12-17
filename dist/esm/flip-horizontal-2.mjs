export const name="flip-horizontal-2";
export const id="dl_cfec710a685f45a28002";
export const url=new URL("../icons/arrows/swap-sync/flip-horizontal-2/flip-horizontal-2.svg?v=021fcddd3cc1ccfbbb8729af7a060ca3039d4d13766bed82eeb1cd7d67335ea0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
