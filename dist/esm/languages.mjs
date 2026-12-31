export const name="languages";
export const id="dl_6a9d7bba87ec402bb75b";
export const url=new URL("../icons/maps-places/globes-world/languages/languages.svg?v=71c83a3b3ccddfcf51d8c686b6bf12353d2b9bc63022c4d7156fb1e486e3ef7b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
