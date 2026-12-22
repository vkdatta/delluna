export const name="memory-light";
export const id="dl_10936428b5104dff84bc";
export const url=new URL("../icons/files-storage/databases-drives/memory/memory-light.svg?v=6d8fffa5704cdd0a6037c63b0c1b8b28aaf8cd1207e329818321e7a8614dd68f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
