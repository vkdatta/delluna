export const name="lowercase-fill";
export const id="dl_7331f34c21bc58b54359";
export const url=new URL("../icons/text-editing/headings-fonts/lowercase/lowercase-fill.svg?v=18d448d4333e44e2824f70062653820fc60692bcaec0711d036cb4e60a8a83fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
