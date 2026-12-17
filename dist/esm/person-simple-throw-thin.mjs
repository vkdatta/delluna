export const name="person-simple-throw-thin";
export const id="dl_0f5bf11a22804896b3a9";
export const url=new URL("../icons/people/users-accounts/person-simple-throw/person-simple-throw-thin.svg?v=e32ca6c3c5f5a4796f9da44c18a89d1ba5f05e8b1b54155ebc529b8a4197e8f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
