export const name="caret-line-up-duotone";
export const id="dl_f6d2ac1eeff14171b733";
export const url=new URL("../icons/arrows/chevrons-carets/caret-line-up/caret-line-up-duotone.svg?v=6b91bf0ec4911d5ec2925a769b12c8bd0f8792c02405cbe6242a52d78e7cda5a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
