export const name="matrix-logo-duotone";
export const id="dl_cc7a0b55adec4987a9a6";
export const url=new URL("../icons/brands/logos/matrix-logo/matrix-logo-duotone.svg?v=9a8ee29cdd2bd8812bc8480977b8ca633ebaff43b2bdd71bcf6fddceca9f8ff0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
