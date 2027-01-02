export const name="dishwasher-gen-fill";
export const id="dl_66e6a62b29f40df6feff";
export const url=new URL("../icons/smart-home/appliances-kitchen/dishwasher-gen/dishwasher-gen-fill.svg?v=d10326d89f7709e4ce48a6d6903103fe3f8416e2e01e74f4ae37c98f464a783c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
