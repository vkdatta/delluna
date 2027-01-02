export const name="allergies";
export const id="dl_4926690e6ce324b546d7";
export const url=new URL("../icons/health-medical/medical-care/allergies/allergies.svg?v=8b71528b3c914f76728580b4457dabefd347c7f8e7f0fee086e346eb2fc46491",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
