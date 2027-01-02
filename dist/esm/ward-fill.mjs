export const name="ward-fill";
export const id="dl_e3bc05bd72d7c7c518d2";
export const url=new URL("../icons/health-medical/medical-care/ward/ward-fill.svg?v=2d78bd8c8c15aec75d9c95255fdf29fc4c8228800160807c9c9c785b928346cb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
