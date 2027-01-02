export const name="person-fill";
export const id="dl_1edde43d7d807be91ae5";
export const url=new URL("../icons/people/users-accounts/person/person-fill.svg?v=15485e87808a054939d4ced0bc746f56e79b5b33e7f6913cf7ec2117b3b8403c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
