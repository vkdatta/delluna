export const name="mode-dual";
export const id="dl_6013243f3f6a7a105cf6";
export const url=new URL("../icons/ui/display-theme/mode-dual/mode-dual.svg?v=44b54b43761fd13caf4bc8cc48757b2ac96724eb3774bc520263aeb7324c46e2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
