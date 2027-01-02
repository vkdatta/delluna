export const name="switch-access";
export const id="dl_0a0630bce33e258747e5";
export const url=new URL("../icons/ui/selection-controls/switch-access/switch-access.svg?v=6cadeeac3e7241d7e3812fe5dade398749790047d3089003fb706d098c8a1950",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
