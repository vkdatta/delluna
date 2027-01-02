export const name="plumbing";
export const id="dl_19ecfa72ff6f265dcfe5";
export const url=new URL("../icons/smart-home/appliances-kitchen/plumbing/plumbing.svg?v=f6cd1272bd9cba3723339801764c50bdd734bb4e5b4cf5f87e4e9193b35f9689",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
