export const name="sauna-fill";
export const id="dl_abd1c08a4b1925e4b44a";
export const url=new URL("../icons/health-medical/fitness-wellness/sauna/sauna-fill.svg?v=0e3388782959625b6817294a2e81dcff26fcc4ae358a3cae8bea2a2dbd55f782",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
