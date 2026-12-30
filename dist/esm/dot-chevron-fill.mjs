export const name="dot-chevron-fill";
export const id="dl_e296fe39577b46a58f72";
export const url=new URL("../icons/delluna-chevrons-6-weights/dot-chevron/dot-chevron-fill.svg?v=ec66398c74f407a027bc5d56138451a98228bd248838d56718216bab872abe4b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
