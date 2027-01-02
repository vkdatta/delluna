export const name="security-camera-bold";
export const id="dl_4152b380d06d953e9759";
export const url=new URL("../icons/security/shields-protection/security-camera/security-camera-bold.svg?v=ec7f09beae3ae265615c6246e53400b3caf85ad048d6c21ca4e460f21ade2e2b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
