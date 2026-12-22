export const name="window-open-fill";
export const id="dl_2c704b2e4358572b0668";
export const url=new URL("../icons/ui/windows-tabs/window-open/window-open-fill.svg?v=c0edc60cc6a202fb35f37d3ce2709ab2d2cc98178e84967aec447b1f2cd14564",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
