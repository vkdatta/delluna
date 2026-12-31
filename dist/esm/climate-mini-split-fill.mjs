export const name="climate-mini-split-fill";
export const id="dl_d12ae7942a2b12db0a78";
export const url=new URL("../icons/ui/layout-panels/climate-mini-split/climate-mini-split-fill.svg?v=c4aa77aa6a6235837594718e353edfa555a26fd2fd824196eb336aaf25873a4e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
