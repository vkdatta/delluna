export const name="folder-thin";
export const id="dl_b588840c96914f31abab";
export const url=new URL("../icons/bug-folder-icons/folder/folder-thin.svg?v=473e938afb60936004f8dcb77544c26f8105e61220af9e7ef6248cb546a0fc67",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
