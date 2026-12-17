export const name="flag";
export const id="dl_57c1048d32a44e41932d";
export const url=new URL("../icons/symbols/flags-signs/flag/flag.svg?v=6aa914cfab0b1c6fba5c33e5b93be2b43465f9c0ad3dd06f8c772ababa2fa4ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
