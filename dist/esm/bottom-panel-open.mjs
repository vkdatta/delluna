export const name="bottom-panel-open";
export const id="dl_bb5f4ed3531a6059dddc";
export const url=new URL("../icons/ui/layout-panels/bottom-panel-open/bottom-panel-open.svg?v=34bfebd161bbc944064f85d5e282e5a1c002e016e44d1379944de40cf81ea4a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
