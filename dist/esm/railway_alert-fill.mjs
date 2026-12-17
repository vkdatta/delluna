export const name="railway_alert-fill";
export const id="dl_61dd53fc6054aab8c19e";
export const url=new URL("../icons/transport/public-transit/railway_alert/railway_alert-fill.svg?v=4be894707ab03732b6a410653df9e31987f31018078a397f30f423a032ab7bf4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
