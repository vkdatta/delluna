export const name="box-arrow-down-light";
export const id="dl_6a71c7b9a3f641189519";
export const url=new URL("../icons/ui/layout-panels/box-arrow-down/box-arrow-down-light.svg?v=14bdc909228692114012b14be5da2cf2ca1598b8751d20ea5c5c642a4760c108",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
