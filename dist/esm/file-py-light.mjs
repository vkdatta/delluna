export const name="file-py-light";
export const id="dl_df5748f7f9aa43778737";
export const url=new URL("../icons/files-storage/files/file-py/file-py-light.svg?v=0a30972cb92cd90758b2455f64f3b39421e87c6adbb8864b54914ef20b9d861d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
