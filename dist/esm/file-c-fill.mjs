export const name="file-c-fill";
export const id="dl_eb48489a82c041c38fce";
export const url=new URL("../icons/files-storage/files/file-c/file-c-fill.svg?v=6d7edc0f22a5b942569660cf52db4c10777a3dea51d27cb9ed0374cb011c693f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
