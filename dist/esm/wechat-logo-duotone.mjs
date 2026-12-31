export const name="wechat-logo-duotone";
export const id="dl_236983959a1e2461a0cd";
export const url=new URL("../icons/brands/logos/wechat-logo/wechat-logo-duotone.svg?v=b28d67e9e23f32473c56ac7dd7f01370809081b6115e0afef84cecd310c49243",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
