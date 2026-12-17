export const name="plug-charging-thin";
export const id="dl_78bedf6f2f354e229861";
export const url=new URL("../icons/tools-energy/power-electricity/plug-charging/plug-charging-thin.svg?v=034b42c8e231577bd760855cc4fd87c147f433f5b67e46f5f5477859c17177ee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
