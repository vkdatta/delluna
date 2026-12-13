export const name="file-x-corner";
export const id="dl_a22e18aa8ab1434292d0";
export const url=new URL("../icons/files-storage/files/file-x-corner/file-x-corner.svg?v=05a1635cb9c585def2563c57ebe723e4b21e6fa01c39eebd71cbfaaa902afd97",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
