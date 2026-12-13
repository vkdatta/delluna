export const name="git-pull-request-arrow";
export const id="dl_7730cfeacf634fecbabf";
export const url=new URL("../icons/development/version-control/git-pull-request-arrow/git-pull-request-arrow.svg?v=ef01e44618ced1da5e27c0966562e7e2ac2fa0dda7fb1fff9096100e5b4d3b56",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
