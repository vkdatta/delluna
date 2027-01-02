export const name="dev-to-logo-thin";
export const id="dl_54fddc72b4df4b678fe4";
export const url=new URL("../icons/brands/logos/dev-to-logo/dev-to-logo-thin.svg?v=9e800aeafdf4a7712c5f5e75a0bc5214d9429f97b6d93007cd4148dc12b26b45",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
