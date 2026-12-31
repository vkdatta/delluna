export const name="messenger-logo-duotone";
export const id="dl_053dde2f7eba4afa92c3";
export const url=new URL("../icons/brands/logos/messenger-logo/messenger-logo-duotone.svg?v=e9b37e8f2adf7618393b33687af030b64d439f135224e03e1fc19388308c1d2b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
