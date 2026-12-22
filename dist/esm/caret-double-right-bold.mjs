export const name="caret-double-right-bold";
export const id="dl_afb01dc7b25645449a18";
export const url=new URL("../icons/arrows/chevrons-carets/caret-double-right/caret-double-right-bold.svg?v=a552ee01736790060fea7c87ba66a8b45e358aa1a646db1d8769b3397272acb9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
