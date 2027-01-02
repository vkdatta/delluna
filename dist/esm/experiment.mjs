export const name="experiment";
export const id="dl_70eab13d21bff86a8852";
export const url=new URL("../icons/health-medical/science-lab/experiment/experiment.svg?v=b84372a1131862528ead78c095d4df491d9b9cba676aa78fa29ac847d1c0a111",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
