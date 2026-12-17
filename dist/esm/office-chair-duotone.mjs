export const name="office-chair-duotone";
export const id="dl_7060a0ec88e44034802a";
export const url=new URL("../icons/education-work/business-office/office-chair/office-chair-duotone.svg?v=7e547db7dc619743f37707464a2cdc8b8dec21f304a29dec688d3226de7d6717",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
