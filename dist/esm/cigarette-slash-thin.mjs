export const name="cigarette-slash-thin";
export const id="dl_bd195cef86cc4cefaef4";
export const url=new URL("../icons/health-medical/medical-care/cigarette-slash/cigarette-slash-thin.svg?v=224a3c099028885663da1a608e5c12f52ac48dc5848d0c585f9b7334da8ff5c7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
