export const name="sports-cricket-fill";
export const id="dl_b7bd03d8d202bc8bd674";
export const url=new URL("../icons/leisure/sports/sports-cricket/sports-cricket-fill.svg?v=59b4d15297e6daf519387a2d8fba9c3b475724b130aace84965ca169129e8fd7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
