export const name="desktop_mac-fill";
export const id="dl_14b564ca306459cb8e30";
export const url=new URL("../icons/devices/computers/desktop_mac/desktop_mac-fill.svg?v=961351ce057b14a6f93ffd72565be6995e85b8235cffdd21d9e2648247f84a2b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
