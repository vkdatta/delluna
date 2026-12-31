export const name="allergy-light";
export const id="dl_c424abb5a5f148b4999d";
export const url=new URL("../icons/health-medical/medical-care/allergy/allergy-light.svg?v=37d78e45000e19d059ee6e3c9ec55d70f51e8c7f32982c9e760134add78c2077",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
