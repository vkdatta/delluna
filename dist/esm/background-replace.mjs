export const name="background-replace";
export const id="dl_96d1f277cbf13c66847e";
export const url=new URL("../icons/arrows/swap-sync/background-replace/background-replace.svg?v=5217978f1f6ec9514429aaea50ebfc6f9f8818e107a14300231122c58b7306fc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
