export const name="pencil-simple-fill";
export const id="dl_9a726ba0a3cc46868a8e";
export const url=new URL("../icons/drawing-design/drawing-tools/pencil-simple/pencil-simple-fill.svg?v=b78e7b71cb19d43e235983a883d50ab78cf9227f9864106e1aa4f366ee317aa8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
