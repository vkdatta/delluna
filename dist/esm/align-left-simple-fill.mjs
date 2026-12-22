export const name="align-left-simple-fill";
export const id="dl_6e32113b3211494cbc54";
export const url=new URL("../icons/ui/alignment-distribution/align-left-simple/align-left-simple-fill.svg?v=47985afe6ed3952d1b44967045a0de9d2b861c435a287d81fa18f3e915dd19d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
