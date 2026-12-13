
(() => {
    "use strict";

    // ==========================================
    // MOBILE NAVIGATION
    // ==========================================

    const menu = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".primary-nav");

    if (menu && nav) {
        menu.addEventListener("click", () => {
            const open = nav.classList.toggle("open");

            menu.setAttribute("aria-expanded", String(open));
            menu.setAttribute(
                "aria-label",
                open ? "Close navigation" : "Open navigation"
            );
        });

        nav.querySelectorAll("a").forEach(a => {
            a.addEventListener("click", () => {
                nav.classList.remove("open");
                menu.setAttribute("aria-expanded", "false");
            });
        });

        document.addEventListener("keydown", e => {
            if (e.key === "Escape") {
                nav.classList.remove("open");
                menu.setAttribute("aria-expanded", "false");
            }
        });
    }


    // ==========================================
    // FOOTER YEAR
    // ==========================================

    document.querySelectorAll("[data-year]").forEach(el => {
        el.textContent = new Date().getFullYear();
    });


    // ==========================================
    // 12.12 MEGA SALE COUNTDOWN
    // PAKISTAN STANDARD TIME (UTC+05:00)
    // ==========================================

    const countdown = document.getElementById("saleCountdown");

    if (countdown) {

        // Exact deadline: 1 January 2027, 12:00 AM Pakistan time.
        const saleDeadline = Date.parse(
            "2027-01-01T00:00:00+05:00"
        );

        const saleBanner = document.getElementById("saleBanner");

        const saleNote = document.querySelector(
            ".sale-pricing-note"
        );

        const units = {
            days: countdown.querySelector(
                '[data-countdown="days"]'
            ),

            hours: countdown.querySelector(
                '[data-countdown="hours"]'
            ),

            minutes: countdown.querySelector(
                '[data-countdown="minutes"]'
            ),

            seconds: countdown.querySelector(
                '[data-countdown="seconds"]'
            )
        };

        let countdownInterval = null;

        // Check that all countdown elements exist.
        const elementsReady = Object.values(units).every(
            element => element !== null
        );

        // Add zero before single digits.
        const pad = number => {
            return String(number).padStart(2, "0");
        };


        // ======================================
        // SALE ENDED
        // ======================================

        const endSale = () => {

            document.body.classList.add("sale-ended");

            if (saleBanner) {
                saleBanner.innerHTML =
                    '<strong class="sale-ended-message">SALE ENDED</strong>';

                saleBanner.setAttribute("role", "status");
            }

            if (saleNote) {
                saleNote.remove();
            }

            if (countdownInterval !== null) {
                clearInterval(countdownInterval);
                countdownInterval = null;
            }
        };


        // ======================================
        // UPDATE COUNTDOWN
        // ======================================

        const updateCountdown = () => {

            // Date.now() returns an absolute timestamp.
            // Therefore, visitors in every timezone
            // see the same remaining countdown.

            const currentTime = Date.now();

            const remaining = saleDeadline - currentTime;

            // Stop when the deadline is reached.
            if (remaining <= 0) {
                endSale();
                return;
            }

            const totalSeconds = Math.floor(
                remaining / 1000
            );

            const days = Math.floor(
                totalSeconds / 86400
            );

            const hours = Math.floor(
                (totalSeconds % 86400) / 3600
            );

            const minutes = Math.floor(
                (totalSeconds % 3600) / 60
            );

            const seconds = totalSeconds % 60;


            // Display countdown values.
            units.days.textContent = pad(days);
            units.hours.textContent = pad(hours);
            units.minutes.textContent = pad(minutes);
            units.seconds.textContent = pad(seconds);
        };


        // ======================================
        // START COUNTDOWN
        // ======================================

        if (!elementsReady) {
            console.error(
                "Countdown error: Missing countdown HTML elements."
            );

        } else {

            // Check immediately when page loads.
            updateCountdown();

            // Start automatic one-second updates.
            if (
                Date.now() < saleDeadline &&
                countdownInterval === null
            ) {
                countdownInterval = setInterval(
                    updateCountdown,
                    1000
                );
            }
        }
    }


    // ==========================================
    // CONTACT PAGE PACKAGE SELECTION
    // ==========================================

    const select = document.getElementById("packageSelect");

    if (select) {

        const chosen = new URLSearchParams(
            location.search
        ).get("package");

        if (chosen) {

            const option = [...select.options].find(o =>
                o.text.toLowerCase() === chosen.toLowerCase() ||
                (
                    chosen.toLowerCase() === "enterprise" &&
                    o.text.toLowerCase().includes("enterprise")
                )
            );

            if (option) {
                select.value = option.value;
            }
        }
    }


    // ==========================================
    // EMAILJS CONTACT FORM
    // ORIGINAL CONFIGURATION PRESERVED
    // ==========================================

    const form = document.getElementById("contactForm");

    if (form) {

        const status = document.getElementById("formStatus");

        const button = form.querySelector(
            'button[type="submit"]'
        );

        const EMAILJS = {
            serviceId: "service_xjsgdp5",
            templateId: "template_tlj3i8h",
            publicKey: "y24iMm8ylTIvc3JGx"
        };

        const configured = Object.values(EMAILJS).every(
            value => !value.startsWith("YOUR_")
        );

        const messageStatus = (text, type) => {
            status.textContent = text;
            status.className = "form-status " + type;
        };


        form.addEventListener("submit", async e => {

            e.preventDefault();

            if (!form.reportValidity()) {
                return;
            }

            const v = Object.fromEntries(
                new FormData(form).entries()
            );

            // Submission time in Pakistan timezone.
            const submissionTime = new Date().toLocaleString(
                "en-PK",
                {
                    dateStyle: "medium",
                    timeStyle: "short",
                    timeZone: "Asia/Karachi"
                }
            );

            const body =
                `New website enquiry - M.A. Digital Agency\n\n` +
                `Name: ${v.from_name}\n` +
                `Email: ${v.reply_to}\n` +
                `Phone: ${v.phone}\n` +
                `Service Required: ${v.service_required}\n` +
                `Package: ${v.package}\n` +
                `Submission Time: ${submissionTime}\n\n` +
                `Message:\n${v.message}`;


            const mailto = () => {
                location.href =
                    "mailto:mabdullahmasood21@gmail.com?subject=" +
                    encodeURIComponent(
                        "Website enquiry - " + v.package
                    ) +
                    "&body=" +
                    encodeURIComponent(body);
            };


            button.disabled = true;
            button.textContent = "Sending...";


            if (configured) {

                try {

                    const res = await fetch(
                        "https://api.emailjs.com/api/v1.0/email/send",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type": "application/json"
                            },

                            body: JSON.stringify({
                                service_id: EMAILJS.serviceId,
                                template_id: EMAILJS.templateId,
                                user_id: EMAILJS.publicKey,

                                template_params: {
                                    from_name: v.from_name,
                                    reply_to: v.reply_to,
                                    phone: v.phone,
                                    service_required: v.service_required,
                                    package: v.package,
                                    submission_time: submissionTime,
                                    message: v.message,
                                    to_email: "mabdullahmasood21@gmail.com"
                                }
                            })
                        }
                    );

                    if (!res.ok) {
                        throw new Error("EmailJS request failed");
                    }

                    form.reset();

                    messageStatus(
                        "Thank you! Your enquiry has been sent successfully.",
                        "success"
                    );

                } catch (_) {

                    messageStatus(
                        "EmailJS could not send the enquiry. Opening your email app as a fallback.",
                        "error"
                    );

                    mailto();
                }

            } else {

                messageStatus(
                    "EmailJS is not configured yet. Opening your email app with your enquiry...",
                    "success"
                );

                mailto();
            }


            button.disabled = false;
            button.textContent = "Send enquiry ↗";

        });
    }

})();
