export const name="chevron-line-down-fill";
export const id="dl_8906e1da9da3406e88dd";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-line-down/chevron-line-down-fill.svg?v=f927275987fef0f1d40e43bc39e051e4c3ca7b57b4551dbddf34556b10e4cb66",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
