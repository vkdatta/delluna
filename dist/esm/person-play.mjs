export const name="person-play";
export const id="dl_40bf66a2c90888a61f9f";
export const url=new URL("../icons/people/users-accounts/person-play/person-play.svg?v=47017c5b6fd0552d1fb81562de05bdff00418fc6436298b48992c5e9778a147d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
