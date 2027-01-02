export const name="bottom-sheets";
export const id="dl_36971fa3289db350f799";
export const url=new URL("../icons/ui/windows-tabs/bottom-sheets/bottom-sheets.svg?v=2f0fb1fa88179badd69054bdf0be99515c0e1a341936f00f1c62452f5583ed1a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
