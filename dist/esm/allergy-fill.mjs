export const name="allergy-fill";
export const id="dl_d50e7729a3403519083a";
export const url=new URL("../icons/health-medical/medical-care/allergy/allergy-fill.svg?v=d6a70fad0aca2de6ea6fe85fc6d2fad992294760b1bbe8ba3ef280104d386dc3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
