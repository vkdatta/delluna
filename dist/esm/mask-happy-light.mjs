export const name="mask-happy-light";
export const id="dl_56047b8bdf3c497d8249";
export const url=new URL("../icons/health-medical/medical-care/mask-happy/mask-happy-light.svg?v=ddea10572a6b5fc8b46a2bd556f5f8d7788e6b2cc5484a59608fa48da440bf78",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
