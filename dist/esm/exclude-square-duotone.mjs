export const name="exclude-square-duotone";
export const id="dl_bcee857fae4b473a88fa";
export const url=new URL("../icons/math/functions-calculus/exclude-square/exclude-square-duotone.svg?v=282d918eb9ff490380636e3005fb613e39df71d29f7df98a8770fff620713c91",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
