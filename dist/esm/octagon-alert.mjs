export const name="octagon-alert";
export const id="dl_10638f22d70b4df49800";
export const url=new URL("../icons/ui/status-alerts/octagon-alert/octagon-alert.svg?v=bc914f885b9eb6e846b066d796ba397750412bf63b9c667f67e52ce09d6fc0c0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
