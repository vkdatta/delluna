export const name="disabled-by-default";
export const id="dl_791146dd5ccdd073d0bc";
export const url=new URL("../icons/ui/selection-controls/disabled-by-default/disabled-by-default.svg?v=cd53deb1e3b4b55ebc22c73324a32961a423884161d1630a8736ca6bc23d7cab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
