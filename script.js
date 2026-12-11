(() => {
  "use strict";
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false");
    }));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }
    });
  }
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  const select = document.getElementById("packageSelect");
  if (select) {
    const chosen = new URLSearchParams(location.search).get("package");
    if (chosen) {
      const option = [...select.options].find(o => o.text.toLowerCase() === chosen.toLowerCase());
      if (option) select.value = option.value;
    }
  }
  const form = document.getElementById("contactForm");
  if (form) {
    const status = document.getElementById("formStatus");
    const button = form.querySelector("button[type=submit]");
    // Configure with your EmailJS Service ID, Template ID and Public Key.
    // Never place a private key or email password in browser code.
    const EMAILJS = { serviceId:"service_xjsgdp5", templateId:"template_tlj3i8h", publicKey:"y24iMm8ylTIvc3JGx" };
    const configured = Object.values(EMAILJS).every(v => !v.startsWith("YOUR_"));
    const messageStatus = (text, type) => { status.textContent = text; status.className = "form-status " + type; };
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const v = Object.fromEntries(new FormData(form).entries());
      const submissionTime = new Date().toLocaleString("en-PK", { dateStyle:"medium", timeStyle:"short", timeZone:"Asia/Karachi" });
      const body = `New website enquiry - M.A. Digital Agency\\n\\nName: ${v.from_name}\\nEmail: ${v.reply_to}\\nPhone: ${v.phone}\\nService Required: ${v.service_required}\\nPackage: ${v.package}\\nSubmission Time: ${submissionTime}\\n\\nMessage:\\n${v.message}`;
      const mailto = () => { location.href = "mailto:mabdullahmasood21@gmail.com?subject=" + encodeURIComponent("Website enquiry - " + v.package) + "&body=" + encodeURIComponent(body); };
      button.disabled = true; button.textContent = "Sending...";
      if (configured) {
        try {
          const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
            method:"POST", headers:{"Content-Type":"application/json"},
            body:JSON.stringify({service_id:EMAILJS.serviceId,template_id:EMAILJS.templateId,user_id:EMAILJS.publicKey,
              template_params:{from_name:v.from_name,reply_to:v.reply_to,phone:v.phone,service_required:v.service_required,package:v.package,submission_time:submissionTime,message:v.message,to_email:"mabdullahmasood21@gmail.com"}})
          });
          if (!res.ok) throw new Error("EmailJS request failed");
          form.reset(); messageStatus("Thank you! Your enquiry has been sent successfully.","success");
        } catch (_) { messageStatus("EmailJS could not send the enquiry. Opening your email app as a fallback.","error"); mailto(); }
      } else { messageStatus("EmailJS is not configured yet. Opening your email app with your enquiry...","success"); mailto(); }
      button.disabled = false; button.textContent = "Send enquiry ↗";
    });
  }
})();
