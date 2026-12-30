export const name="chevrons-right-left-duotone";
export const id="dl_c8e48f5d723f48b09a99";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-right-left/chevrons-right-left-duotone.svg?v=453dc83161cef69941238c9af38bde0002a1bb89c18297d8e616a9d7938a534e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
