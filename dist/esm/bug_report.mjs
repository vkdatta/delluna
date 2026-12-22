export const name="bug_report";
export const id="dl_d0cdba03128b7e93f73f";
export const url=new URL("../icons/development/code/bug_report/bug_report.svg?v=9907533e3cfa280a66d033ded381f9b995f794ac10e360666e1d19373e0c17c2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
