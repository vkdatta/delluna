export const name="discord-logo-duotone";
export const id="dl_2480c70e17e74210bd5f";
export const url=new URL("../icons/brands/logos/discord-logo/discord-logo-duotone.svg?v=5a020b71bf5274b6e9dc1dc69ad5d1ba546e237d57fac29e6a7bc562257eec9a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
