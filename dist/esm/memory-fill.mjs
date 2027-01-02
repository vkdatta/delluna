export const name="memory-fill";
export const id="dl_4575ba34b5247a632774";
export const url=new URL("../icons/files-storage/databases-drives/memory/memory-fill.svg?v=a05e6dbdf124b988b4dec1d303bc60fe670a8f5e8520517ad985df00171cbef8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
