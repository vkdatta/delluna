export const name="gitlab-logo-thin";
export const id="dl_132ee5a615414beb8113";
export const url=new URL("../icons/brands/logos/gitlab-logo/gitlab-logo-thin.svg?v=134c8b4f9cb4ecf6019905b7eb5f0b79840fcbfd09030bbc324adf04e02baa84",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
