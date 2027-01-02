export const name="brightness-7-fill";
export const id="dl_12b736a04563381caa60";
export const url=new URL("../icons/ui/display-theme/brightness-7/brightness-7-fill.svg?v=c13eaedff55651428dcd907584bf111784bade75dbfbc48f7622f495f4d364e6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
