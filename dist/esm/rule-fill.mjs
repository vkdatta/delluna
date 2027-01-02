export const name="rule-fill";
export const id="dl_bf1b8c9f21d7886b2f6c";
export const url=new URL("../icons/ui/layout-panels/rule/rule-fill.svg?v=584cf5ea4339ff28b514c0fe07d115fd5666b2b0e9b9d5df3fa151ecf28e8bb0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
