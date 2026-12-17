export const name="kanban-duotone";
export const id="dl_2cddec4b16c749718f97";
export const url=new URL("../icons/ui/layout-panels/kanban/kanban-duotone.svg?v=2b5b8eb6ba858d5b39383fd5debf8c368cfb9e7ae0402cfdb238eba4887dbfb6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
