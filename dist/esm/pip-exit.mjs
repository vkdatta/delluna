export const name="pip-exit";
export const id="dl_c41a6cddba0d3709c7ee";
export const url=new URL("../icons/ui/windows-tabs/pip-exit/pip-exit.svg?v=200fe4e666a8e34b9cf85fd0d033b155312af1bede6829d3e3cabdf4684f3193",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
