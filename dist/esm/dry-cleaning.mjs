export const name="dry-cleaning";
export const id="dl_4efaec9f860629aeb15d";
export const url=new URL("../icons/nature/weather/dry-cleaning/dry-cleaning.svg?v=ec13a505a4d62c4690fd64a3bfb648f3749fd537bd3e5d0a547d64c18c13b9a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
