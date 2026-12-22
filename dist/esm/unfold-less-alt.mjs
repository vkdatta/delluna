export const name="unfold-less-alt";
export const id="dl_d664cbae6708819708a8";
export const url=new URL("../icons/arrows/expand-collapse/unfold-less-alt/unfold-less-alt.svg?v=7f41eacb3f10f7676d63b5a3e1455824de599ff2e62fc42a639af16ff4d5fee0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
