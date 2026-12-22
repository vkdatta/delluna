export const name="local-police-fill";
export const id="dl_4d1dee90101753163dac";
export const url=new URL("../icons/security/shields-protection/local-police/local-police-fill.svg?v=f05976cac068dce35edf87132ad8d67c467690539b39a17da557d5574f051f70",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
