export const name="picnic-table-thin";
export const id="dl_4088dfffa508402eb743";
export const url=new URL("../icons/text-editing/tables/picnic-table/picnic-table-thin.svg?v=f8de34aa10529fbf0b49e06f23dc794503e6455a078c1fba724a2e8f2d3b226c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
