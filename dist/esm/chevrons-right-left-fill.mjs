export const name="chevrons-right-left-fill";
export const id="dl_0d967389b6634614bb45";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-right-left/chevrons-right-left-fill.svg?v=03390ad76efa8993356150ce566186a8f35701a07c09c1c483e07f6fd9a98c8b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
