export const name="styler";
export const id="dl_67c39c4ab516f2aff8f1";
export const url=new URL("../icons/drawing-design/color-effects/styler/styler.svg?v=ec13a505a4d62c4690fd64a3bfb648f3749fd537bd3e5d0a547d64c18c13b9a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
