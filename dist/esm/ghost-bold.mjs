export const name="ghost-bold";
export const id="dl_9173da078ec14a3d9f7e";
export const url=new URL("../icons/files-storage/files/assets/ghost/ghost-bold.svg?v=d0d5f81bc41cb53c4d097ff7c55868600659f335388d6355288a975027c863f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
