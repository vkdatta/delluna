export const name="chevron-first-fill";
export const id="dl_d165e7bbc70e4757a457";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-first/chevron-first-fill.svg?v=5d3eac937e589f719ff8a5c4a7279ca4c719a7676aa7fcdd4a43074c08a1beed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
