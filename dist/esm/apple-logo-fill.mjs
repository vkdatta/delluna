export const name="apple-logo-fill";
export const id="dl_5896570ebed7436a86d5";
export const url=new URL("../icons/brands/logos/apple-logo/apple-logo-fill.svg?v=33ead3c1edb57ee1ca6a6dea012e2b871dd285ad5446eeb4c65b1d60408be00a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
