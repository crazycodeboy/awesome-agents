// The strip stays legible in both GitHub themes. The issue title doubles as its alt text.
export function issueStrip(issue,lang){
 const lines=issue.lines[lang]
 const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const text=esc(lines[0]),date=issue.start.replaceAll('-','.')+' – '+issue.end.slice(5).replace('-','.')
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 188" width="1040" height="188" role="img">
<title>Awesome Agent · ${issue.number} · ${text}</title>
<defs>
 <pattern id="dots" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><circle cx="3" cy="3" r="2.1" fill="#82a8ff" opacity=".65"/></pattern>
 <clipPath id="panel"><rect width="1040" height="188" rx="22"/></clipPath>
 <path id="spark" d="M0-19Q2-2 17 0Q2 2 0 19Q-2 2-17 0Q-2-2 0-19Z" fill="#ffda24"/>
</defs>
<g clip-path="url(#panel)">
 <rect width="1040" height="188" fill="#071e49"/>
 <circle cx="950" cy="152" r="205" fill="#103bcc"/>
 <circle cx="982" cy="210" r="188" fill="url(#dots)"/>
 <g stroke="#8cadff" fill="none" stroke-width="2.6" stroke-linecap="round"><path d="M726 140h85m-44 11h78M780 89h51M952 60l30-24m-22 38 42-12m-31 28 20 1"/></g>
 <use href="#spark" x="805" y="46"/><use href="#spark" x="984" y="137"/>
 <g fill="#ffe04b" stroke="#041837" stroke-width="7" stroke-linejoin="round">
  <path d="M848 49Q812 19 856 13Q878 11 879 35Zm88-4Q972 16 929 10Q906 8 906 32Z"/>
  <path d="M850 142l-9 23 25-13m60 0 23 12-11-23"/>
  <circle cx="893" cy="99" r="70" fill="#00122e"/>
  <circle cx="889" cy="93" r="70"/>
  <circle cx="889" cy="93" r="55" fill="#fff5d6" stroke-width="5"/>
  <path d="M889 48v5m45 40h-5m-40 45v-5m-45-40h5" stroke-width="4" stroke-linecap="round"/>
  <path d="M889 61v32l-26 15" fill="none" stroke-width="9" stroke-linecap="round"/>
  <circle cx="889" cy="93" r="7" fill="#1548e3" stroke-width="3"/>
 </g>
 <g font-family="Arial,Segoe UI,PingFang SC,Microsoft YaHei,sans-serif" font-weight="700">
  <rect x="35" y="27" height="33" width="168" rx="8" fill="#ffdc31"/>
  <text x="119" y="50" font-size="21" letter-spacing="1" text-anchor="middle" fill="#071e49">WEEKLY  #${issue.number}</text>
  <text x="225" y="51" font-size="22" fill="#bbcfff" letter-spacing="1">${date}</text>
  <text x="33" y="117" font-size="${lang?42:46}" fill="#fff7e0" letter-spacing="-0.8">${text}</text>
  <text x="36" y="160" font-size="25" fill="#bfd2ff">${esc(lines[1])}</text>
 </g>
</g>
</svg>`
}
