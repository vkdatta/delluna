export const name="caret-circle-up-fill";
export const id="dl_5d7210383d684d049ec4";
export const url=new URL("../icons/arrows/chevrons-carets/caret-circle-up/caret-circle-up-fill.svg?v=1a96516b7637466a487236fa1d8b43755c5f2280e6ad8ca955739da1afaebf09",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
