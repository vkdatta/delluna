export const name="chess-bishop-fill";
export const id="dl_ba1fb51c738a4ce09582";
export const url=new URL("../icons/icons/chess-bishop/chess-bishop-fill.svg?v=f9e8d4b37819748a4eef7542ec78805312f19ff49f6c2aa59d7cad1dd369cc71",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
