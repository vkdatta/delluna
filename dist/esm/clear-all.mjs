export const name="clear-all";
export const id="dl_b7f4f6e685a6d9c721a4";
export const url=new URL("../icons/ui/actions/clear-all/clear-all.svg?v=9ad1ca699545b237cdaf2908c0ddb2d4bcaccbfd0a2e167c5acd6cea3cd650b4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
