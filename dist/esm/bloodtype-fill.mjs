export const name="bloodtype-fill";
export const id="dl_3ca918430fd2884ff784";
export const url=new URL("../icons/health-medical/medical-care/bloodtype/bloodtype-fill.svg?v=f5249c86b63847c38fb33ccb8664758b9104f91f6aba626714831d812e4a6bd9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
