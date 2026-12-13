export const name="caret-down-fill";
export const id="dl_7fe8ded8ab014fe18c1b";
export const url=new URL("../icons/arrows/chevrons-carets/caret-down/caret-down-fill.svg?v=33550432966b277d6cf891f4db186357f4a83b1f8a5c7770c6ad6f5dee9b0b34",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
