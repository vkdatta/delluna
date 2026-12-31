export const name="brush-cleaning";
export const id="dl_43752169de534b008bab";
export const url=new URL("../icons/drawing-design/drawing-tools/brush-cleaning/brush-cleaning.svg?v=4c90527e543428420e0b9e91fbf5866d0386211e052b397226f62d9a13a22388",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
