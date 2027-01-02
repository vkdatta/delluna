export const name="all-out-fill";
export const id="dl_3458db4535c3441b40d2";
export const url=new URL("../icons/ui/selection-controls/all-out/all-out-fill.svg?v=7f42a6251aa3ec0e73ba2b526cf5eaaa11e3a8e8d63169f9e0e61909447bcf19",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
