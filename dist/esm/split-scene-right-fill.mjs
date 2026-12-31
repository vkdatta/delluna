export const name="split-scene-right-fill";
export const id="dl_eecb77507e342e3063a1";
export const url=new URL("../icons/ui/layout-panels/split-scene-right/split-scene-right-fill.svg?v=4b0bc3cb3943149241244b43dc0aaed2e3cccc393aded9935100354b8344e9d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
