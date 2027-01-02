export const name="toolbar-fill";
export const id="dl_35fb49a7effe12395faa";
export const url=new URL("../icons/ui/layout-panels/toolbar/toolbar-fill.svg?v=98d0dd6b7546eb0c1d1e22cf5d4b5636d73ff4ad522e7f9a46f9a8a59498fc4b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
