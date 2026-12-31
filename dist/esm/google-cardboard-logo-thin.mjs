export const name="google-cardboard-logo-thin";
export const id="dl_9ea3883d94fb428a812f";
export const url=new URL("../icons/brands/logos/google-cardboard-logo/google-cardboard-logo-thin.svg?v=b2928aaa122823ee970e6de098a51095fe9517f9421e2ec5ddd9f74519f1dfc6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
