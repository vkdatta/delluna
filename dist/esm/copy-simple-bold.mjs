export const name="copy-simple-bold";
export const id="dl_61874f016e0b4577933a";
export const url=new URL("../icons/ui/actions/copy-simple/copy-simple-bold.svg?v=07fffd56d467dd8881c04ab5d573eb74421f0014b22a6a662667f43eb4755e6e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
