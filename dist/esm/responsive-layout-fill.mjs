export const name="responsive-layout-fill";
export const id="dl_b2db424a7e9bf8e4d60f";
export const url=new URL("../icons/ui/layout-panels/responsive-layout/responsive-layout-fill.svg?v=cd1ac69f2d35f59ef3f348f105873b323038b6a4ac26eda2ba554971de84b853",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
