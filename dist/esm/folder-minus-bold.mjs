export const name="folder-minus-bold";
export const id="dl_73a8cdd03f704cabb628";
export const url=new URL("../icons/files-storage/folders/folder-minus/folder-minus-bold.svg?v=522236e6c6610198d0a3a8d9d5b0dd62a0c1094bb0bb8530e42e8faa302d741f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
