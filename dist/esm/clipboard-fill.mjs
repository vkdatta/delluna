export const name="clipboard-fill";
export const id="dl_0f12366da42344938b52";
export const url=new URL("../icons/files-storage/documents-notes/clipboard/clipboard-fill.svg?v=bb7aa6ed8901d7ab227f5745e41abe0671da77be3f01fb9fe5210ef111a2962b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
