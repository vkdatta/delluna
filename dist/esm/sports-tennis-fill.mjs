export const name="sports-tennis-fill";
export const id="dl_1fa34eb3b444689710cd";
export const url=new URL("../icons/leisure/sports/sports-tennis/sports-tennis-fill.svg?v=bf3c064dcce468d30b9c11b6129abf0873deb31ae7a056175eef4a2ffecade79",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
