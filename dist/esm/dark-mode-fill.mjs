export const name="dark-mode-fill";
export const id="dl_c39b9d6df84c036f0b27";
export const url=new URL("../icons/ui/display-theme/dark-mode/dark-mode-fill.svg?v=762635cb91d4c731c383a5e1d28e9f147355dc6d765fc12718d46f353fa69db9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
