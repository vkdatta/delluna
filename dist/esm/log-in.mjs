export const name="log-in";
export const id="dl_a4d5a378c19640689165";
export const url=new URL("../icons/ui/actions/log-in/log-in.svg?v=02cbe695ff8afd2b74089487171206a27738cab5f36bfdf05b85f6b961b13ed8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
