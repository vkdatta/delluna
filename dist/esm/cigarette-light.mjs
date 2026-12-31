export const name="cigarette-light";
export const id="dl_b0089ab2ff024567b060";
export const url=new URL("../icons/health-medical/medical-care/cigarette/cigarette-light.svg?v=960137130facfed2f70bd707f019152cd5fd7a08927bb077ce25ee3f84a91343",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
