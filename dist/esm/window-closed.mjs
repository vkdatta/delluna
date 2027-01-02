export const name="window-closed";
export const id="dl_14b1c81b3bf99bdb2ba4";
export const url=new URL("../icons/ui/windows-tabs/window-closed/window-closed.svg?v=7fefbdd3140b7ef6e5aaef0fd022a5878583a36dc0df8919a9ac5f5b3de17331",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
