export const name="refresh-fill";
export const id="dl_a198170cb096b89c5fe2";
export const url=new URL("../icons/arrows/swap-sync/refresh/refresh-fill.svg?v=a7be09a506fe096df35a8c63e53152ed098b87e2426be7bb8eff12880b19a46a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
