export const name="paste-fill";
export const id="dl_41c5594606df4612a559";
export const url=new URL("../icons/cut-copy-paste-delluna-weights/paste/paste-fill.svg?v=2d4f1fe69f2ba5a82176a72046c6757fb39d1d89dab6d83f8821c426069ba153",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
