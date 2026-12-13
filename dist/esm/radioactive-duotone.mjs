export const name="radioactive-duotone";
export const id="dl_a166a9a4ff114763b7fc";
export const url=new URL("../icons/health-medical/medical-care/radioactive/radioactive-duotone.svg?v=d7c407eafbb65fb9300ec5aef6d9f86fe3fc8481285a55934a1479967292cb31",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
