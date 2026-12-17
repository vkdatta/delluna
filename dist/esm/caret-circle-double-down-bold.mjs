export const name="caret-circle-double-down-bold";
export const id="dl_19c7200a9b444ae19b63";
export const url=new URL("../icons/arrows/chevrons-carets/caret-circle-double-down/caret-circle-double-down-bold.svg?v=a1005131d9776a6647ee63a0647eeb74b422b9f2fb27bb47eea30555bdbfe588",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
