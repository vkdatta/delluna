export const name="folder-search";
export const id="dl_5899bc56c2c74f999628";
export const url=new URL("../icons/files-storage/folders/folder-search/folder-search.svg?v=995a0d45b502216d5e04f93842dd845b186a24dc488a78b8fbc03c80f93519c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
