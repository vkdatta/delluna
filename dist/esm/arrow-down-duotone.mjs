export const name="arrow-down-duotone";
export const id="dl_a97341655fa94f819f1d";
export const url=new URL("../icons/arrows/straight/arrow-down/arrow-down-duotone.svg?v=79a6af31ae990d78742b2b0cd4e96cb1ee7734f7ff821c712c2895025e2e5ee7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
