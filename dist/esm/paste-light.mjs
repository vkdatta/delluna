export const name="paste-light";
export const id="dl_edd3c796f1734733bbf8";
export const url=new URL("../icons/cut-copy-paste-delluna-weights/paste/paste-light.svg?v=c59a5622f02f3a7592cdb9bb2f928f1f9a4a4d4586a2bef4e989898821c4e674",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
