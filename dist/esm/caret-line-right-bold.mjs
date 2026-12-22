export const name="caret-line-right-bold";
export const id="dl_5884d0678fcf4fcfbf39";
export const url=new URL("../icons/arrows/chevrons-carets/caret-line-right/caret-line-right-bold.svg?v=06c80a9eca2dedec28c4a3aafd8efbea44ccebfcd551729f7127b25fa3edc402",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
