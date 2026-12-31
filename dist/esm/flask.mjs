export const name="flask";
export const id="dl_a054e70ece9443eeb443";
export const url=new URL("../icons/health-medical/science-lab/flask/flask.svg?v=6fe1929c860962cadddc917a3d119145444537ccaee6a9d618e7d856c16f8501",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
