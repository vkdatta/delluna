export const name="groups-fill";
export const id="dl_352a5a335f416be4874a";
export const url=new URL("../icons/people/groups-community/groups/groups-fill.svg?v=d60186e9ed465b864031f26390663a9578681bea545ad6e3291d8e16bd8a5456",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
