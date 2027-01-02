export const name="summary";
export const id="dl_13b9aa389eff4e558600";
export const url=new URL("../icons/text-editing/headings-fonts/summary/summary.svg?v=3be7127a725fd51b4d50504aac74bc5e4e7af736a1c81c4133a1d2a9a88fc4d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
