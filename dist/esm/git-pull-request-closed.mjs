export const name="git-pull-request-closed";
export const id="dl_19efa6e71d324c618e73";
export const url=new URL("../icons/development/version-control/git-pull-request-closed/git-pull-request-closed.svg?v=0b176b9fec4693b9c05517acf5c08858d86b0588486187a2734e9c159a7614c9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
