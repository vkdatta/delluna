export const name="article-ny-times-bold";
export const id="dl_2c60b709e9c3414f8b1c";
export const url=new URL("../icons/files-storage/documents-notes/article-ny-times/article-ny-times-bold.svg?v=ce61fb2fafbd923c8875971fab3085bb60017f5e997d5833ddc28826a9deb6a9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
