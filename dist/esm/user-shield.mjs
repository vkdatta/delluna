export const name="user-shield";
export const id="dl_5906a117a3074f4fa391";
export const url=new URL("../icons/people/users-accounts/user-shield/user-shield.svg?v=51d24d4749d5a318c494088e14bbe40741789108bad57ea9be58c86567310808",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
