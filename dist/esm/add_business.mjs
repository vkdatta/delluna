export const name="add_business";
export const id="dl_23cc3a2550df6ce87b6b";
export const url=new URL("../icons/education-work/business-office/add_business/add_business.svg?v=45cfc387771289349ff483438f44cadfb8f1abbdaf0a74696790e85d3fa44ba3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
