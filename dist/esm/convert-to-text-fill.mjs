export const name="convert-to-text-fill";
export const id="dl_c1af36123650c7630f9b";
export const url=new URL("../icons/text-editing/headings-fonts/convert-to-text/convert-to-text-fill.svg?v=4bf7733d3cea93a822b882f2d2b9698c8440ec3013e03c23455c29992ee4085c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
