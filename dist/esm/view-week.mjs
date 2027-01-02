export const name="view-week";
export const id="dl_598642d7b0d6d017a4c5";
export const url=new URL("../icons/ui/layout-panels/view-week/view-week.svg?v=f6a2fbf09de205efbe90666caf7f8e3580d5edd777bfe3e62b5f53690126fe77",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
