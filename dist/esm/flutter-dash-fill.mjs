export const name="flutter-dash-fill";
export const id="dl_afd0626b1f64fd32ef27";
export const url=new URL("../icons/development/code/flutter-dash/flutter-dash-fill.svg?v=afb0585d8c9f17e09424e417bec2c484b4b4a65320d53260eb68315fb6503b4a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
