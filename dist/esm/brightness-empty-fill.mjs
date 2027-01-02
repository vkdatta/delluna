export const name="brightness-empty-fill";
export const id="dl_d718ded8f790eba8b3ce";
export const url=new URL("../icons/ui/display-theme/brightness-empty/brightness-empty-fill.svg?v=02fe3b23eab46ac6c3a110dd5249677c032cd5e18c51eaada331e26a0c44b3ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
