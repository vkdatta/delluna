export const name="splitscreen-portrait-fill";
export const id="dl_36af8bdf3c5566a3ec1e";
export const url=new URL("../icons/ui/layout-panels/splitscreen-portrait/splitscreen-portrait-fill.svg?v=3f0aa9ab7d34e8f7a767db1b55a185b9dbb16d28173fac346975c9adc30cb7a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
