export const name="capture-fill";
export const id="dl_5c7b45fc8bbbe10e0963";
export const url=new URL("../icons/ui/layout-panels/capture/capture-fill.svg?v=976ed6085d147ae1e91ed9336a64f8907f4bd12654987497c134922da044de1a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
