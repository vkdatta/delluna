export const name="server-cog";
export const id="dl_01aa965cc8f64000a505";
export const url=new URL("../icons/files-storage/databases-drives/server-cog/server-cog.svg?v=9ce080ffd81fdf7403ad047d7b4bafcc93abda63955dea6fdcc926f8dd16c5b0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
