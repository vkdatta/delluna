export const name="chair-umbrella";
export const id="dl_b639b33afb0314a11d10";
export const url=new URL("../icons/smart-home/doors-windows-furniture/chair-umbrella/chair-umbrella.svg?v=c9bd3b5fc42f780f040a256a359f307a17f072068a5c5fe6000d4df774260ef0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
