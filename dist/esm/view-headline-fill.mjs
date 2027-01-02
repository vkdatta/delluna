export const name="view-headline-fill";
export const id="dl_04df7d27587580315da9";
export const url=new URL("../icons/ui/layout-panels/view-headline/view-headline-fill.svg?v=33632365dfbb16601df64fb9db98b3e02a1f1304ed8c16ba506b5248abfa9c5a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
