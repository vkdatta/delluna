export const name="business_chip";
export const id="dl_f0ead986b741ddfdf30d";
export const url=new URL("../icons/education-work/business-office/business_chip/business_chip.svg?v=bc000d7925e77207db0fb42f8cf8bcb58285a8d43c2c289417167913709462ee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
