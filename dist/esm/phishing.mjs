export const name="phishing";
export const id="dl_e8d4cffea5b9c9b1c03c";
export const url=new URL("../icons/security/shields-protection/phishing/phishing.svg?v=99f22b36f84910fbd00a82f298ba360cead31935f63b6ee1a1a05221412238d9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
