export const name="view-agenda";
export const id="dl_9ac5ff758106ff160d06";
export const url=new URL("../icons/ui/layout-panels/view-agenda/view-agenda.svg?v=34e4e73a88532bbbd0a69cd8d12ea3a6876f31efc1768c7855fdb55b8795daa5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
