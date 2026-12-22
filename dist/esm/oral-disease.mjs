export const name="oral-disease";
export const id="dl_ab21229c33b18b17d037";
export const url=new URL("../icons/health-medical/anatomy-specialties/oral-disease/oral-disease.svg?v=e7b2304d526d38ab852a121c380e0a07bf177178e13f26a67bd11450cb0e659b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
