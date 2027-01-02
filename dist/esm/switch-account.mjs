export const name="switch-account";
export const id="dl_cd7b6c54754bf8a94add";
export const url=new URL("../icons/people/users-accounts/switch-account/switch-account.svg?v=c24689d7358a5490e17646813aaa26e93b03bb3f996898cc1acf54a3b441624d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
