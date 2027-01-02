export const name="squares-four-thin";
export const id="dl_41e99d28f69a97eb1852";
export const url=new URL("../icons/shapes/basic-shapes/squares-four/squares-four-thin.svg?v=78be34b8059d7ca9eded63ec25fb53d24c2f42e704e9b14e7d178b47542fef81",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
