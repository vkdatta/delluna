export const name="contrast-circle-fill";
export const id="dl_d274d1ac09b170f7e524";
export const url=new URL("../icons/ui/display-theme/contrast-circle/contrast-circle-fill.svg?v=eee6e9bff1a88c375ae554fa40e1df2b4a8a7a542985552a64147b9fb4b700d7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
