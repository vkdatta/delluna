export const name="disco-ball-fill";
export const id="dl_365aff86927e4bad8f91";
export const url=new URL("../icons/leisure/entertainment-celebration/disco-ball/disco-ball-fill.svg?v=f8231f073c70668a1680ab7231725ffac6bbaa51ccb89d14033aff8036f13582",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
