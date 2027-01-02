export const name="badge-fill";
export const id="dl_d15ea3c7c79eda6199c5";
export const url=new URL("../icons/people/users-accounts/badge/badge-fill.svg?v=f8cd0f67a6a61a21f34a997dd69a9f1e62d481190722f9ef84c3a38c5de4d76a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
