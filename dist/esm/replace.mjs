export const name="replace";
export const id="dl_47a486966a144f899f10";
export const url=new URL("../icons/arrows/swap-sync/replace/replace.svg?v=1baed9db95ebf36372e25d128d43c444289fd02118d258ff60203fbaaebc9d16",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
