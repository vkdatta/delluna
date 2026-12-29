export const name="airline-seat-legroom-reduced-duotone";
export const id="dl_7b179e6ab6984954b8da";
export const url=new URL("../icons/icons/airline-seat-legroom-reduced/airline-seat-legroom-reduced-duotone.svg?v=ae9db38beb115d2fa229af616960111b3448d4f9f8f3ff83c37b2edd1f676bc9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
