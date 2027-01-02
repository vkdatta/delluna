export const name="dynamic-feed-fill";
export const id="dl_5b19690ba0ddc97c9914";
export const url=new URL("../icons/ui/layout-panels/dynamic-feed/dynamic-feed-fill.svg?v=5246e2818f5a341919aff9914bfcd23fae036e036ae1104ebe29d09ee08eb95c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
