export const name="pix-logo-bold";
export const id="dl_83d39b4343c044089206";
export const url=new URL("../icons/brands/logos/pix-logo/pix-logo-bold.svg?v=19c05f897b2dd3e667a00ae6f628b1f68e3cadb9ac8ba11aec21b32bb8e3c38a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
