export const name="folder-simple-star-bold";
export const id="dl_17b3e5c59aee46e4bb93";
export const url=new URL("../icons/files-storage/folders/folder-simple-star/folder-simple-star-bold.svg?v=56aa263a7ee6b0b1798dcb6d5cb3c786f42c7667a5815773088a43be84598adc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
