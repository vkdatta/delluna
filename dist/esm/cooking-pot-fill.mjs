export const name="cooking-pot-fill";
export const id="dl_a54a5750841b478fa896";
export const url=new URL("../icons/smart-home/appliances-kitchen/cooking-pot/cooking-pot-fill.svg?v=ed6abd535472dbbc41f4d8ba682ad8b6f9948f75bda609df4a1bd47ca0efc391",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
