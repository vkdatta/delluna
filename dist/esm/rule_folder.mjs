export const name="rule_folder";
export const id="dl_dc59b578f6849b61063e";
export const url=new URL("../icons/ui/layout-panels/rule_folder/rule_folder.svg?v=379c6bc8337b62baf07f39536fd6de1ee59f6c70e2a4725d12e8c6b91ea68ee9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
