export const name="database-arrow-up";
export const id="dl_eafac642e6544a4db559";
export const url=new URL("../icons/files-storage/databases-drives/database-arrow-up/database-arrow-up.svg?v=c49f6491457a00c6c826482a02ef3fefa38884406c64ffdbfb8c657d56e54cc0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
