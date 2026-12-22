export const name="apple-podcasts-logo";
export const id="dl_7433d34b97f241ac84b4";
export const url=new URL("../icons/brands/logos/apple-podcasts-logo/apple-podcasts-logo.svg?v=6d5d2f1e8a6aa84d8fef60b832a278dd9d9c5b9959595f36f4a47a8b1f8796e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
