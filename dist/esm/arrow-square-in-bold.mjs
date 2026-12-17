export const name="arrow-square-in-bold";
export const id="dl_225db11f865a4676a0ca";
export const url=new URL("../icons/arrows/in-circle-square/arrow-square-in/arrow-square-in-bold.svg?v=6a15369ed35d57e7f4625d1f70802cc85b4a1692d4948d2695307cc9fb573808",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
