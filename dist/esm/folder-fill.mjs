export const name="folder-fill";
export const id="dl_49020dd03fe14d9d9d3b";
export const url=new URL("../icons/bug-folder-icons/folder/folder-fill.svg?v=b02f883737edee592eac809e0fd0a6d7727ec8e0a90f5c1c8fdad808bf61bb2b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
