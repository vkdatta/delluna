export const name="pages-fill";
export const id="dl_7ab832beb2659608aab5";
export const url=new URL("../icons/ui/layout-panels/pages/pages-fill.svg?v=2e56cf56fa9bbb840439e5f216c5dc8bebab434677d45b10b131bdc65905bd3f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
