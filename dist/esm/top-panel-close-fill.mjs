export const name="top-panel-close-fill";
export const id="dl_4327c92bf7a8ec0f2403";
export const url=new URL("../icons/ui/layout-panels/top-panel-close/top-panel-close-fill.svg?v=7ce91342c0136e55b68d8bb8141b01d2998ea083a2661cd47da086a0e5816091",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
