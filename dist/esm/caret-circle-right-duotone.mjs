export const name="caret-circle-right-duotone";
export const id="dl_62b55e5c05524ab0bbed";
export const url=new URL("../icons/arrows/chevrons-carets/caret-circle-right/caret-circle-right-duotone.svg?v=57e173dcac1734a9ac004306554dc117decc65b41937354340a05f49927cdc85",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
