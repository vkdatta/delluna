export const name="groups-3";
export const id="dl_4d5eaaf92581ff2f67db";
export const url=new URL("../icons/people/groups-community/groups-3/groups-3.svg?v=04e78515cc65770d7324a35ae7f9edace97d12a9edea01f9b7adeb24913181ea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
