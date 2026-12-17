export const name="file-zip-duotone";
export const id="dl_5d3ce550156347f5ad5a";
export const url=new URL("../icons/files-storage/files/file-zip/file-zip-duotone.svg?v=9dee0c2597c5471b45ea55c87b3de872cb26bca1f8b8ea31866b83a1d7726ad7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
