export const name="extension-fill";
export const id="dl_cd859de222a8e013a761";
export const url=new URL("../icons/leisure/games-toys/extension/extension-fill.svg?v=63f75c0fef99faeee962296a2b02fdef99d81dceeef4eae112e0f9752236c450",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
