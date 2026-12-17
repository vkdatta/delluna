export const name="folder-code";
export const id="dl_5c3964d479e44153b3b0";
export const url=new URL("../icons/files-storage/folders/folder-code/folder-code.svg?v=c53844026600e5c33d382788c04c0fb4735c800df40c545b0864bad40dc592f6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
