export const name="flask-conical";
export const id="dl_8b57c461f12a46888d7d";
export const url=new URL("../icons/health-medical/science-lab/flask-conical/flask-conical.svg?v=830724172f6a8f4a3560b2ea468337f1284addd7527e5e3df762c7fa0708f6b2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
