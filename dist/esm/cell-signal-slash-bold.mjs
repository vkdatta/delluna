export const name="cell-signal-slash-bold";
export const id="dl_2f7ae865ad4b40d69724";
export const url=new URL("../icons/mobile/cellular-signal/cell-signal-slash/cell-signal-slash-bold.svg?v=c6c12df5aa6074b6c841ea9a9dd7887338365bece11d30df5e6b87ef941935a4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
