export const name="table-sign";
export const id="dl_55cac05d20ca6c66e456";
export const url=new URL("../icons/text-editing/tables/table-sign/table-sign.svg?v=f4b33803fd24c0d3ba9156bb3a2de6eae2d841e616cac169ff3c9a3d5cf580c2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
