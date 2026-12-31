export const name="chevrons-right-duotone";
export const id="dl_2f2d3c7073bb40dbb9c5";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-right/chevrons-right-duotone.svg?v=09dcb51fe3c2f6d4b3df1947379537df6e5ca0a530aa973b67f576faad78ea66",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
