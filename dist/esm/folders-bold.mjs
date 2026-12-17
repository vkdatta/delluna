export const name="folders-bold";
export const id="dl_18e10df8a0554d849ce1";
export const url=new URL("../icons/files-storage/folders/folders/folders-bold.svg?v=2f58044a3b50a642fb458250427b667b40e4737228dd1e1f2f72073c9fc183da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
