export const name="badminton";
export const id="dl_657b04f4ccf2bce8799f";
export const url=new URL("../icons/leisure/sports/badminton/badminton.svg?v=b84ff0a6e1bbafc16595eda507467d1aa834840e18490e61bcdd24de44182a7c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
