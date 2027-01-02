export const name="article";
export const id="dl_5c24396841540a37b0d3";
export const url=new URL("../icons/files-storage/documents-notes/article/article.svg?v=126d5ff27dc58c4b14621237fab29e3d6ef4207e3050965d2894491aa4042211",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
