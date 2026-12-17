export const name="check-circle";
export const id="dl_8b5ad650902049c5ba57";
export const url=new URL("../icons/ui/selection-controls/check-circle/check-circle.svg?v=e02a080c3d1a758de5c5fd41abd913dec4cffbc70fe1e9637dbf7ce35f377055",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
