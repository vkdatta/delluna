export const name="panel-bottom-dashed";
export const id="dl_ad8aa4a79ee24818aee7";
export const url=new URL("../icons/ui/layout-panels/panel-bottom-dashed/panel-bottom-dashed.svg?v=45c9fc14b86c3c0eb5b510896c4e6b0fde7a713539a873ff2e107eb7b18cfd3b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
