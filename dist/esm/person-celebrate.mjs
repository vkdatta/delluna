export const name="person-celebrate";
export const id="dl_9f25062d9d5a66481f52";
export const url=new URL("../icons/people/users-accounts/person-celebrate/person-celebrate.svg?v=ce4eb8c5bcd35b181886abe52e60c4f0c4863e91ce18bc529e6426e0cc4cbad1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
