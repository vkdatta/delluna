export const name="person-simple-throw-light";
export const id="dl_8c3df8f0d2094f918979";
export const url=new URL("../icons/people/users-accounts/person-simple-throw/person-simple-throw-light.svg?v=834e94d85506f1224a717b67ed922697ec698fdee073e333c509416d0bf3b7d7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
