export const name="perspective-fill";
export const id="dl_03dba3c6cb8849ae8034";
export const url=new URL("../icons/drawing-design/color-effects/perspective/perspective-fill.svg?v=964e48370fcb30d23798c1fb6d8a9a053a9cbbc6e28cc9ab7e425aa2f60b703b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
