import { createEnquiry } from "../api/enquiries.js";

// AGAPIAN DIGITAL - Website Interactions

// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    function closeMenu() {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.textContent = "☰";
    }

    menuToggle.addEventListener("click", function (event) {
        event.stopPropagation();

        const isOpen = navLinks.classList.toggle("is-open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (event) {
        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
            menuToggle.focus();
        }
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 650) {
            closeMenu();
        }
    });
}


// Contact Form Preview
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const enquiryModal = document.getElementById("enquiryModal");
const enquiryModalIcon = document.getElementById("enquiryModalIcon");
const enquiryModalTitle = document.getElementById("enquiryModalTitle");
const enquiryModalMessage = document.getElementById("enquiryModalMessage");
const enquiryModalOk = document.getElementById("enquiryModalOk");
const enquiryModalClose = document.getElementById("enquiryModalClose");
const submitButton = contactForm?.querySelector(".contact-send");

if (contactForm && formStatus && enquiryModal && submitButton) {

    function setFormStatus(state, message) {
        formStatus.hidden = !message;
        formStatus.dataset.state = state || "";
        formStatus.textContent = message || "";
    }

    function resetSubmitButton() {
        submitButton.disabled = false;
        submitButton.innerHTML = 'Send Enquiry <span>↗</span>';
    }

    function closeEnquiryModal() {
        if (enquiryModal.open) {
            enquiryModal.close();
        }
    }

    function openEnquiryModal(state, title, message) {
        enquiryModal.dataset.state = state;
        enquiryModalIcon.textContent = state === "success" ? "✓" : "!";
        enquiryModalTitle.textContent = title;
        enquiryModalMessage.textContent = message;
        enquiryModal.showModal();
        enquiryModalOk.focus();
    }

    enquiryModalOk?.addEventListener("click", closeEnquiryModal);
    enquiryModalClose?.addEventListener("click", closeEnquiryModal);

    enquiryModal.addEventListener("click", function (event) {
        if (event.target === enquiryModal) {
            closeEnquiryModal();
        }
    });

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Sending enquiry...";
        setFormStatus("pending", "Sending your enquiry...");

        try {

            const formData = new FormData(contactForm);

            const data = {
                full_name: formData.get("fullName"),
                business_name: formData.get("businessName"),
                work_email: formData.get("email"),
                phone_number: formData.get("phone"),
                service: formData.get("service"),
                message: formData.get("projectDetails")
            };

            await createEnquiry(data);

            contactForm.reset();
            setFormStatus("", "");
            openEnquiryModal(
                "success",
                "Enquiry received",
                "Thank you for getting in touch. We have received your enquiry and will respond shortly."
            );

        } catch (error) {

            console.error("Enquiry submission error:", error);

            setFormStatus("", "");
            openEnquiryModal(
                "error",
                "Enquiry not sent",
                error.message || "Something went wrong. Please try again."
            );

        } finally {
            resetSubmitButton();
        }

    });

}
