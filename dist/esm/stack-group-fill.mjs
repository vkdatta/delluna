export const name="stack-group-fill";
export const id="dl_3fb95a557e0a22c9e3c7";
export const url=new URL("../icons/ui/layout-panels/stack-group/stack-group-fill.svg?v=a1d70e45156f50b688dd85f2dbc78d908569f156c82e39c51afff2b16917f1cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
