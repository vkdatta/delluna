export const name="case-lower";
export const id="dl_7532debb23964b36bc38";
export const url=new URL("../icons/text-editing/headings-fonts/case-lower/case-lower.svg?v=6ebac3e440637ebcf308f19df756d4ab172afa61e6b3ef0ef5d09c650e94ba54",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
