const root=document.documentElement,button=document.querySelector("[data-theme-toggle]"),label=document.querySelector("[data-theme-label]");
const saved=localStorage.getItem("portfolio-theme"),system=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
function setTheme(theme){root.dataset.theme=theme;if(button){const dark=theme==="dark";button.setAttribute("aria-pressed",String(dark));button.setAttribute("aria-label",dark?"Switch to light theme":"Switch to dark theme");if(label)label.textContent=dark?"Light mode":"Dark mode";}}
setTheme(saved||system);
button?.addEventListener("click",()=>{const next=root.dataset.theme==="dark"?"light":"dark";localStorage.setItem("portfolio-theme",next);setTheme(next);});
document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
document.querySelector("form")?.addEventListener("submit",event=>{event.preventDefault();const status=document.querySelector("[data-form-status]");if(status)status.textContent="The form is validated, but it is not connected to a message service yet.";});
