export const name="eyebrow-fill";
export const id="dl_ecce1108077a8d8e8550";
export const url=new URL("../icons/health-medical/anatomy-specialties/eyebrow/eyebrow-fill.svg?v=3def1b8b465ea98acfe84ae45c8c3f63d5bbfcff658bb7f480076a91cb2285c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
