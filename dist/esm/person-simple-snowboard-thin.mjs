export const name="person-simple-snowboard-thin";
export const id="dl_efcd7d40fe7c48f398c1";
export const url=new URL("../icons/people/users-accounts/person-simple-snowboard/person-simple-snowboard-thin.svg?v=a68a66826f42f3c4bdd6fcea2f940aeb4930fbb56f9d0e4030dd5d8602d2b611",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
