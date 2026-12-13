export const name="back-dismiss";
export const id="dl_4edef0c0026e82be0a6b";
export const url=new URL("../icons/arrows/straight/back-dismiss/back-dismiss.svg?v=2371c5448273829623a994e0a858c72f50bef3fd70613848370d191003d3e617",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
