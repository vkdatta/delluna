export const name="copy-simple-fill";
export const id="dl_f86c2ce6931f402fba9b";
export const url=new URL("../icons/ui/actions/copy-simple/copy-simple-fill.svg?v=fcdec75f7146d53b90e933b88182871a0fc4f42e494e549ea76a39e1ecbd8411",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
