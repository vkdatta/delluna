export const name="looks-fill";
export const id="dl_fd1be13afcc250356e93";
export const url=new URL("../icons/math/numbers/looks/looks-fill.svg?v=7f1ad11f269223c616ebbd701e76c4d963ff87d5db2a0ff6508e8eb5ddd4489e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
