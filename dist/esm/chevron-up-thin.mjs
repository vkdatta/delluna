export const name="chevron-up-thin";
export const id="dl_da96bff5ab7641b081ae";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-up/chevron-up-thin.svg?v=c2e8f8637af201721f07440bcbbed226a7b83167e0ce824511d90b45831718fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
