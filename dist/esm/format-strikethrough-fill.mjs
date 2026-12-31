export const name="format-strikethrough-fill";
export const id="dl_f111fbdd40fa2b741ce1";
export const url=new URL("../icons/text-editing/formatting/format-strikethrough/format-strikethrough-fill.svg?v=356a40091bb50812d4b179113fd455e77396873e27d465ffabec0550d235b864",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
