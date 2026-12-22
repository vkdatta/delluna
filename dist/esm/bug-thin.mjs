export const name="bug-thin";
export const id="dl_6f790d46875e447ca1aa";
export const url=new URL("../icons/bug-folder-icons/bug/bug-thin.svg?v=4fdcd5312ae74ec972ab592e5bf30633dbc460715a43940a30bb128a765ddb14",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
