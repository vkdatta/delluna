export const name="do-not-step-fill";
export const id="dl_080f8fcfa771d86d8891";
export const url=new URL("../icons/ui/status-alerts/do-not-step/do-not-step-fill.svg?v=702fc4d9c85bfc4a263f762df4bb60e58ed95deb942706be1a15dec666cc91fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
