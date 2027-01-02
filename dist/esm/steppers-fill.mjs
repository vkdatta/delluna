export const name="steppers-fill";
export const id="dl_528917c85565c9f98b71";
export const url=new URL("../icons/ui/layout-panels/steppers/steppers-fill.svg?v=9d18e228906cc8305e41eebf7c5c504e9a2a2f2eb14594b8e196890968b36f8f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
