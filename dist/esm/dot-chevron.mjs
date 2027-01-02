export const name="dot-chevron";
export const id="dl_2303184041d24c3aae14";
export const url=new URL("../icons/delluna-arrows-chevrons/dot-chevron/dot-chevron.svg?v=cef851c1bb53b9188dc7eb8b002af2ea987576dbd907638941d3496e47b19764",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
