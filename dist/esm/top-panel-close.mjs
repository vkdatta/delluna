export const name="top-panel-close";
export const id="dl_bfc677e48314b1fc9bb0";
export const url=new URL("../icons/ui/layout-panels/top-panel-close/top-panel-close.svg?v=ee14898bb9f1190d8d7799bc7238e2c37588bb1f51becf62d713d91d22b99332",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
