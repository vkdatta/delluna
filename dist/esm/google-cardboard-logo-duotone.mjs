export const name="google-cardboard-logo-duotone";
export const id="dl_8ba4a03a5eee474aa60a";
export const url=new URL("../icons/brands/logos/google-cardboard-logo/google-cardboard-logo-duotone.svg?v=6440e2e237c1c3c7082169d95a14dc31fd4c6384814d9dd00c6890b01e92f379",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
