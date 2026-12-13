export const name="gear-fine-fill";
export const id="dl_38444a744fcc4c24bda9";
export const url=new URL("../icons/ui/settings/gear-fine/gear-fine-fill.svg?v=dba9d578e98b6171e9d4767578a614e58aa0dd5e336aa0d46cf066b904a66973",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
