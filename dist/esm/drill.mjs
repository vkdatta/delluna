export const name="drill";
export const id="dl_b8f5d7f60e3e46458c6c";
export const url=new URL("../icons/tools-energy/hand-tools/drill/drill.svg?v=4decd6da3c446c2202a1bac31303bf5df92dba4e8a879de3aad50c3b5693d087",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
