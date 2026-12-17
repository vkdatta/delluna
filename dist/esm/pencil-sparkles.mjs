export const name="pencil-sparkles";
export const id="dl_5e609697054c4f2b857b";
export const url=new URL("../icons/drawing-design/drawing-tools/pencil-sparkles/pencil-sparkles.svg?v=9b7fa898e5c4756f88cf225aefd4c04283c101523f1bb6c4392cb2f8511247ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
