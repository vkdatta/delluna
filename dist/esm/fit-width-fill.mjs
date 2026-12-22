export const name="fit-width-fill";
export const id="dl_134627e9c24c893d2b88";
export const url=new URL("../icons/arrows/expand-collapse/fit-width/fit-width-fill.svg?v=9ddddca7191120f467f068a4e8166ce28913652c6fa66e3ff7a495e539872057",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
