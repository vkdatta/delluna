export const name="person-simple-bold";
export const id="dl_8bbd38868a354506b229";
export const url=new URL("../icons/people/users-accounts/person-simple/person-simple-bold.svg?v=a42d9d3dd1375fd09c71c7b2907bd06d75439dfb4a5be8541de02ed97312c20e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
