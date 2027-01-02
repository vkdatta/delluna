export const name="tools-level-fill";
export const id="dl_34af5d23084d1171654b";
export const url=new URL("../icons/tools-energy/hand-tools/tools-level/tools-level-fill.svg?v=019c1f7fbf9c4402776c6a743ceebc9cf4e1f3b08244d37e275b93537524da64",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
