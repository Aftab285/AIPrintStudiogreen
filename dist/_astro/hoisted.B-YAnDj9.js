import"./hoisted.BxEYyXk0.js";const t=document.getElementById("quote-form-element"),s=document.getElementById("quote-form-success"),n=document.getElementById("success-name");t?.addEventListener("submit",c=>{c.preventDefault();const e=new FormData(t),o=e.get("name"),m=e.get("email"),a=e.get("service"),i=e.get("aiTool"),l=e.get("targetDimensions")||"Not sure yet",r=e.get("substrate"),u=e.get("notes")||"None",d=`Hello! I would like a quote for a design project:
- Name: ${o}
- Email: ${m}
- Service Needed: ${a}
- AI Tool Used: ${i}
- Target Print Dimensions: ${l}
- Substrate / Medium: ${r}
- Notes: ${u}`,g=`https://wa.me/923479429415?text=${encodeURIComponent(d)}`;window.open(g,"_blank"),t&&(t.style.display="none"),s&&(s.style.display="block"),n&&o&&(n.textContent=`Thank you, ${o}!`)});
