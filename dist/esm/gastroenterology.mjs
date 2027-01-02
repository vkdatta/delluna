export const name="gastroenterology";
export const id="dl_055bc956a909cd868e7a";
export const url=new URL("../icons/health-medical/anatomy-specialties/gastroenterology/gastroenterology.svg?v=1859fb65592caeb5c4767e0a726f16cb6619a26ef97928859e1e5bb1cf9eeaec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
