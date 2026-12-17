export const name="article";
export const id="dl_5c24396841540a37b0d3";
export const url=new URL("../icons/files-storage/documents-notes/article/article.svg?v=b0c7b7b69e7de4f4c09cdce42e4bdbbd67f5c9bceffb245caa0ff51eaf592bf3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
