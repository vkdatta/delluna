export const name="highlighter-light";
export const id="dl_7e844f8f50bc4f008d73";
export const url=new URL("../icons/text-editing/formatting/highlighter/highlighter-light.svg?v=933e62226c1a5cf712e1a38f9852e84f06e90dcb9bb4c23f7189dff7277a7558",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
