export const name="dots-nine-fill";
export const id="dl_359188b27a284f66a434";
export const url=new URL("../icons/ui/menus-navigation/dots-nine/dots-nine-fill.svg?v=6892e38d75f3dce54fb53604ef688f63417762c150ab9e8bcf4c18b76914011c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
