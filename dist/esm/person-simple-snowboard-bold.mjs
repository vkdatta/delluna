export const name="person-simple-snowboard-bold";
export const id="dl_a73a4a73c62f4a4dba68";
export const url=new URL("../icons/people/users-accounts/person-simple-snowboard/person-simple-snowboard-bold.svg?v=74697862c545b0a804ae5bc9c1ed39e2670bf706192d7954ee3ef19bdfd38bde",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
