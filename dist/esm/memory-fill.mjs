export const name="memory-fill";
export const id="dl_4575ba34b5247a632774";
export const url=new URL("../icons/files-storage/databases-drives/memory/memory-fill.svg?v=d11bcfba314fe9b1448862666a07fafb5e2c5658d5219fd4947b36c64835c9c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
