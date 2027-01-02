export const name="bloodtype-fill";
export const id="dl_3ca918430fd2884ff784";
export const url=new URL("../icons/health-medical/medical-care/bloodtype/bloodtype-fill.svg?v=b23da4043b5744fe661090c531dba2a5060bbaaa73ebf0ddda0d9380356c34b0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
