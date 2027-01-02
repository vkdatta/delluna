export const name="stack-group";
export const id="dl_051b69ef54b803782978";
export const url=new URL("../icons/ui/layout-panels/stack-group/stack-group.svg?v=aca94bc86db9bdba899fb6c4aba2534d14db958fde2a01b47f2a3abae4019c8a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
