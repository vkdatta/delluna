export const name="court-basketball";
export const id="dl_17f9a768042b4945a2f7";
export const url=new URL("../icons/leisure/sports/court-basketball/court-basketball.svg?v=7e8112c149f7472fd15121e7abd0dcf63d82a22f809e40a035c2652746053569",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
