export const name="toggle-left";
export const id="dl_72278fbe372761db6680";
export const url=new URL("../icons/ui/selection-controls/toggle-left/toggle-left.svg?v=b6a2e0b736561d6c22efe6f761fac74011d90beaba64911acbd6f7edddf15550",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
