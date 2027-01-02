export const name="frame-corners-light";
export const id="dl_c204e80d88ad471eb903";
export const url=new URL("../icons/ui/layout-panels/frame-corners/frame-corners-light.svg?v=6239429679b3184760125bf0569ce7fe1ab3c5c6e5f1a82b854c977fe5bb41b9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
