export const name="chevron-first-fill";
export const id="dl_d165e7bbc70e4757a457";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-first/chevron-first-fill.svg?v=162cb6df906527348eee6d09c846ad10b8b80bd4a490934b1b84261042e90d4c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
