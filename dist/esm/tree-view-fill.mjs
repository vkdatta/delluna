export const name="tree-view-fill";
export const id="dl_137b5e889cdd4dc6db4f";
export const url=new URL("../icons/nature/plants-trees/tree-view/tree-view-fill.svg?v=10acbdec34ab1e751a66ba5e88251589e1414a7f121c82a77c151dcb319eaa45",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
