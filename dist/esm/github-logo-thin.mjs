export const name="github-logo-thin";
export const id="dl_e650e9268da64476ace0";
export const url=new URL("../icons/brands/logos/github-logo/github-logo-thin.svg?v=28af394b84e21d8df032d7b02cc86f1a07da0617d2171c316eeb6de138f6b787",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
