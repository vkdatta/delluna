export const name="planner-banner-ad-pt";
export const id="dl_24582417d9e5ef630515";
export const url=new URL("../icons/files-storage/documents-notes/planner-banner-ad-pt/planner-banner-ad-pt.svg?v=cb2ccd0113da9344775fdb12ddba603d71e8c0dc32e73c615b1ef1d29c678239",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
