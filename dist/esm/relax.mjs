export const name="relax";
export const id="dl_f1d08f1bedc8e63a940e";
export const url=new URL("../icons/health-medical/fitness-wellness/relax/relax.svg?v=7e87b378bff0e6b022c24ca9bd60439e95794fedb542e5f637c23b4592bbc788",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
