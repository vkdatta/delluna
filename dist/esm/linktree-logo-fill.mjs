export const name="linktree-logo-fill";
export const id="dl_c78aa162107148c38aa4";
export const url=new URL("../icons/brands/logos/linktree-logo/linktree-logo-fill.svg?v=201a5b72cdcc46fb4e62ae65acab41d5c8e22e2bf8918d94ece9d8963197e1c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
