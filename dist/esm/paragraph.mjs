export const name="paragraph";
export const id="dl_a71a2d1a53a4417e8952";
export const url=new URL("../icons/text-editing/headings-fonts/paragraph/paragraph.svg?v=62f5329938f7bc1d4885b28fcd700d349eadfcfe1b160c9c52eed98608f8933a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
