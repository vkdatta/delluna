export const name="oven-gen";
export const id="dl_0edccdfdcf0ab9202533";
export const url=new URL("../icons/smart-home/appliances-kitchen/oven-gen/oven-gen.svg?v=9d3dd8b9b179a833257b07dda4d9c91708cf196c8e40e6a5a53aab19527e1f16",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
