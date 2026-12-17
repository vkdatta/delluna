export const name="wifi-remove-fill";
export const id="dl_bdde6244869e47e8ba28";
export const url=new URL("../icons/wifi-icons/wifi-remove/wifi-remove-fill.svg?v=54fa0e1fc8dd6de9d3c1752c9a05fda679b0979474ecc4b681cec82e29f32328",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
