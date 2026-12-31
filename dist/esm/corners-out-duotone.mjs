export const name="corners-out-duotone";
export const id="dl_7598165087f24cc79bd6";
export const url=new URL("../icons/ui/layout-panels/corners-out/corners-out-duotone.svg?v=bda47253af4ef8f42ac7a3f1ebfb9356e74ea6665c4496b88dc94b4d7a492937",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
