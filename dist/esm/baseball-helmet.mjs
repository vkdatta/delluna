export const name="baseball-helmet";
export const id="dl_53195ab96bf04c949223";
export const url=new URL("../icons/leisure/sports/baseball-helmet/baseball-helmet.svg?v=3eecd285a1399f68323fe5b0a4b9d4945cbc62f86eafb86a34a7916b5dab0751",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
