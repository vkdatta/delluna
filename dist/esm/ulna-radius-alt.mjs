export const name="ulna-radius-alt";
export const id="dl_22f4f97be97b71f5a307";
export const url=new URL("../icons/health-medical/anatomy-specialties/ulna-radius-alt/ulna-radius-alt.svg?v=880bbf13ee17a4e655a1bc8b530d3a73df82c90b07349748b1efd0b170237248",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
