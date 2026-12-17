export const name="inspection-panel";
export const id="dl_21576cd1f33b44de84c3";
export const url=new URL("../icons/ui/layout-panels/inspection-panel/inspection-panel.svg?v=dc5228c76196a4f87ee871a2a531b17a0b236372214db379a82097ea973f2b17",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
