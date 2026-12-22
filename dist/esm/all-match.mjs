export const name="all-match";
export const id="dl_b8b9e8197d7266528243";
export const url=new URL("../icons/ui/selection-controls/all-match/all-match.svg?v=b0793a144710eead17fd866fe69bcc673f0f5551f103609e7eeaba8bd002ebee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
