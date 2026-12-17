export const name="phosphor-logo-duotone";
export const id="dl_5f375ec690ba4ce9a9c6";
export const url=new URL("../icons/brands/logos/phosphor-logo/phosphor-logo-duotone.svg?v=85dcfcde9db7496ca014d8798f9d21d253b60a528195bd8c79b6d8d4a2a4b927",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
