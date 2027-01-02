export const name="select-fill";
export const id="dl_5fbdadbc1734c70a04f5";
export const url=new URL("../icons/ui/selection-controls/select/select-fill.svg?v=189db20cb953e6e02822bff809a539e4b104d835e66d21d0a50063e1212b94a7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
