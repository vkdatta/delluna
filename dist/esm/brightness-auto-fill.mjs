export const name="brightness-auto-fill";
export const id="dl_b61a87f45c7255c05e75";
export const url=new URL("../icons/ui/display-theme/brightness-auto/brightness-auto-fill.svg?v=d1c7ce8b00bab83252608fb54684b5f4c086f90a7d8844d94c0d12d93f452779",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
