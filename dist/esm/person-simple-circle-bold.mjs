export const name="person-simple-circle-bold";
export const id="dl_c3c9b16f5dee4c71b7a0";
export const url=new URL("../icons/people/users-accounts/person-simple-circle/person-simple-circle-bold.svg?v=8429a426aeb81ae4317be6939154ed2d67741b6b8b8283f0df0d56614f3e88ec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
