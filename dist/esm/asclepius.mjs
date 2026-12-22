export const name="asclepius";
export const id="dl_202ef54eab3440779d21";
export const url=new URL("../icons/health-medical/medical-care/asclepius/asclepius.svg?v=df2ca0aa6816d433d62bc5971ddd7270e3f89fbc1beb20b3199e68dcc1ad34df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
