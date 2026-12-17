export const name="trash";
export const id="dl_5827698eb5c1e796076f";
export const url=new URL("../icons/ui/actions/trash/trash.svg?v=5fa6a7fe970c599e4bf81bc4e143bbd2b9b5159fec389896a8b18769b12b7940",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
