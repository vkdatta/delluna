export const name="siren-thin";
export const id="dl_a573610ee92bd84ff3ae";
export const url=new URL("../icons/security/shields-protection/siren/siren-thin.svg?v=4d4c5c93a9b931eac86f646ea7402c54f22c259f32deb44f5fe304e4f3544aeb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
