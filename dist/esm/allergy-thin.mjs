export const name="allergy-thin";
export const id="dl_bcca5e32fb4447e5b838";
export const url=new URL("../icons/health-medical/medical-care/allergy/allergy-thin.svg?v=2fcfe86897d8bc2a459bb035fcc96d7f023fa6ec1c9ddbbe8889c4050271d034",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
