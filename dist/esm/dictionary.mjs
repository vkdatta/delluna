export const name="dictionary";
export const id="dl_259cafdf1a0773440233";
export const url=new URL("../icons/text-editing/headings-fonts/dictionary/dictionary.svg?v=13f48db34b5bf9a28d11d592414abaa32f8e49072c064130fb306e9de49a546b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
