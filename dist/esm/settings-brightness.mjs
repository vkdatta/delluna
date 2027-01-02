export const name="settings-brightness";
export const id="dl_e045b817540f3b0ce2ee";
export const url=new URL("../icons/ui/settings/settings-brightness/settings-brightness.svg?v=ef8419dd038bfd82a3140a5fba1eb30052d34c6c3c59a1a49715871410c0a7f6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
