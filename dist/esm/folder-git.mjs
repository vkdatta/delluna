export const name="folder-git";
export const id="dl_1ef330e1a14a4ada9581";
export const url=new URL("../icons/files-storage/folders/folder-git/folder-git.svg?v=bb4e107ed01eaae7f3998f1b582425b1043f6f492eff2b44932c4e2961151f96",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
