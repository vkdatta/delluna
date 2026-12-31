export const name="chevron-right-thin";
export const id="dl_07df7493e146449badbe";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-right/chevron-right-thin.svg?v=9e0e6390f1a34f09e3b1980442ec46d34ae0627f9f8e4416e12bc84b54fce5bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
