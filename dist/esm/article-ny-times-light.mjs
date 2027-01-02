export const name="article-ny-times-light";
export const id="dl_a74f51c6add743edb968";
export const url=new URL("../icons/files-storage/documents-notes/article-ny-times/article-ny-times-light.svg?v=036733bd444e35de055e664d46cfaf4701c0085fc16466fdcd190c165a11cf16",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
