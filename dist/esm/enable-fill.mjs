export const name="enable-fill";
export const id="dl_51488b9f23ffaf468793";
export const url=new URL("../icons/ui/selection-controls/enable/enable-fill.svg?v=dff6a70c15fafc0818d45a61560d506a3a1dd0df8bda9c32e0535d66f2f9b474",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
