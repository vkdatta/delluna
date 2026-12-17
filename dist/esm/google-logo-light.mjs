export const name="google-logo-light";
export const id="dl_c2512e15d9554b45acc0";
export const url=new URL("../icons/brands/logos/google-logo/google-logo-light.svg?v=7994b311f940c38eb7c0cf1867c471b6c6a2712a95fe37bcc8d18c63bd23bd77",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
