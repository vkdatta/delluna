export const name="user-circle-check-fill";
export const id="dl_a31a6edcf3a6d5747b82";
export const url=new URL("../icons/people/users-accounts/user-circle-check/user-circle-check-fill.svg?v=2673904880dec1486b65fc8a082d31bdf53deca79d92e3041ab324b38026cee8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
