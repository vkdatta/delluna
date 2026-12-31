export const name="asclepius-fill";
export const id="dl_413c10ca14ff411b88bc";
export const url=new URL("../icons/health-medical/medical-care/asclepius/asclepius-fill.svg?v=cb744b5b9c6c55e570a082cc73aae9cff1a5233cea484a32bebbd35c7a11d546",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
