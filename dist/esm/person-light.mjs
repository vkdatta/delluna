export const name="person-light";
export const id="dl_e43ae329789545b39a43";
export const url=new URL("../icons/people/users-accounts/person/person-light.svg?v=d302fb3f0f352d133c2fb276cc154f98a538d81d57876dd524651d8798c0d6b4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
