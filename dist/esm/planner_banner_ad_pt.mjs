export const name="planner_banner_ad_pt";
export const id="dl_24582417d9e5ef630515";
export const url=new URL("../icons/files-storage/documents-notes/planner_banner_ad_pt/planner_banner_ad_pt.svg?v=cb2ccd0113da9344775fdb12ddba603d71e8c0dc32e73c615b1ef1d29c678239",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
