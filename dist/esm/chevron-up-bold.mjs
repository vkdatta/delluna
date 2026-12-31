export const name="chevron-up-bold";
export const id="dl_600286f5a1744878bb08";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-up/chevron-up-bold.svg?v=9ceb3e478ad6419fb7f201173ba0036e2a9a4d3c4bd5da15ca7ee229348c5934",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
