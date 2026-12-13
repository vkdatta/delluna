export const name="badge-info";
export const id="dl_2d07ed5662b84c0fbb41";
export const url=new URL("../icons/people/users-accounts/badge-info/badge-info.svg?v=bb0edee321dc370cff756845ea6dd14c6c8eecb3acc7cf9e0bfbb06f833d176b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
