export const name="file-braces-corner";
export const id="dl_54ee81f266a244549d00";
export const url=new URL("../icons/files-storage/files/file-braces-corner/file-braces-corner.svg?v=a040ee571ce99911653c10c90fc888420dbcb112b511ab739adfe50e986b81b6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
