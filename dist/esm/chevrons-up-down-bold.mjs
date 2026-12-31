export const name="chevrons-up-down-bold";
export const id="dl_53a44589ab304006b3cd";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-up-down/chevrons-up-down-bold.svg?v=4134fc6aefd8b1de603706554887cab3265ca158bd6e74d09c85d221d41332ee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
