export const name="user-circle-dashed-bold";
export const id="dl_8c54b27a6c313d092066";
export const url=new URL("../icons/people/users-accounts/user-circle-dashed/user-circle-dashed-bold.svg?v=45a13b3eefbc4396284bcaa51d7aad2277cf6cfc4c989e5337a4576af4b99f03",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
