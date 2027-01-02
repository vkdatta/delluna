export const name="chrome-reader-mode-fill";
export const id="dl_c541325fb88ddef91739";
export const url=new URL("../icons/brands/logos/chrome-reader-mode/chrome-reader-mode-fill.svg?v=09fbea95e50de6a8038e82a03882b083cdcd293f63ecf108e1ceff0feb6c9844",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
