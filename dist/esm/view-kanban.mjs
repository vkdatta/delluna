export const name="view-kanban";
export const id="dl_f45e7bbc73d8d80bd759";
export const url=new URL("../icons/ui/layout-panels/view-kanban/view-kanban.svg?v=da5e9eaa7b6f9bee233d60f6d94f46a82716fe60fec9e0600600fa7bc5ced8af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
