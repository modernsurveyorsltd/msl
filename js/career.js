
/* =========================================
   MODERN SURVEYORS LIMITED
   CAREER CV UPLOAD SYSTEM
   GOOGLE DRIVE ONLY
========================================= */

// GOOGLE APPS SCRIPT WEB APP URL
const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbx2LIXY4KVt2M2xoN620nAAWjBIUmz9tGLf58AThZDrzYLyXi7ttacN8xjb0PtDWwDI/exec";


// =========================================
// CONFIGURATION
// =========================================

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_EXTENSIONS = ["pdf", "doc", "docx"];

const UPLOAD_TIMEOUT = 90000;


// =========================================
// DOM ELEMENTS
// =========================================

const careerForm = document.getElementById("careerForm");
const cvInput = document.getElementById("applicantCV");

const cvName = document.getElementById("cvName");
const cvType = document.getElementById("cvType");
const cvData = document.getElementById("cvData");

const uploadTitle = document.getElementById("uploadTitle");
const uploadDescription = document.getElementById("uploadDescription");

const submitButton = document.getElementById("careerSubmitBtn");
const careerStatus = document.getElementById("careerStatus");

const uploadFrame = document.getElementById("uploadFrame");


// =========================================
// CHECK REQUIRED ELEMENTS
// =========================================

if (
    careerForm &&
    cvInput &&
    cvName &&
    cvType &&
    cvData &&
    uploadTitle &&
    uploadDescription &&
    submitButton &&
    careerStatus &&
    uploadFrame
) {

    let uploadPending = false;
    let uploadTimeout = null;


    // =========================================
    // SHOW STATUS
    // =========================================

    function showCareerStatus(message, type = "") {

        careerStatus.textContent = message;
        careerStatus.className = "career-status " + type;

    }


    // =========================================
    // SHOW SUCCESS MESSAGE
    // =========================================

    function showSuccessMessage() {

        careerStatus.innerHTML = `
            <div class="career-success-message">

                <div class="success-icon">
                    <i class="fa-solid fa-circle-check"></i>
                </div>

                <h3>Application Submitted Successfully!</h3>

                <p>
                    Your CV has been successfully uploaded
                    to Modern Surveyors Limited.
                </p>

                <p>
                    Thank you for your interest in joining our team.
                    We appreciate your application.
                </p>

            </div>
        `;

        careerStatus.className = "career-status success";

        careerStatus.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }


    // =========================================
    // RESET BUTTON
    // =========================================

    function resetSubmitButton() {

        submitButton.disabled = false;

        submitButton.innerHTML =
            'Submit Application <i class="fa-solid fa-arrow-right"></i>';

    }


    // =========================================
    // RESET FILE DISPLAY
    // =========================================

    function resetFileDisplay() {

        uploadTitle.textContent = "Choose Your CV";

        uploadDescription.textContent =
            "PDF, DOC or DOCX · Maximum 10 MB";

    }


    // =========================================
    // FILE EXTENSION
    // =========================================

    function getFileExtension(fileName) {

        return fileName.split(".").pop().toLowerCase();

    }


    // =========================================
    // VALIDATE FILE
    // =========================================

    function validateFile(file) {

        if (!file) {

            showCareerStatus(
                "Please upload your CV.",
                "error"
            );

            return false;
        }

        const extension = getFileExtension(file.name);

        if (!ALLOWED_EXTENSIONS.includes(extension)) {

            showCareerStatus(
                "Only PDF, DOC and DOCX files are accepted.",
                "error"
            );

            return false;
        }

        if (file.size === 0) {

            showCareerStatus(
                "The selected file is empty.",
                "error"
            );

            return false;
        }

        if (file.size > MAX_FILE_SIZE) {

            showCareerStatus(
                "Your CV must not exceed 10 MB.",
                "error"
            );

            return false;
        }

        return true;
    }


    // =========================================
    // VALIDATE APPLICANT INFORMATION
    // =========================================

    function validateApplicant() {

        const name = document.getElementById("applicantName");
        const email = document.getElementById("applicantEmail");
        const phone = document.getElementById("applicantPhone");
        const position = document.getElementById("applicantPosition");

        if (!name || !email || !phone || !position) {

            showCareerStatus(
                "Some application form fields are missing.",
                "error"
            );

            return false;
        }

        if (
            !name.value.trim() ||
            !email.value.trim() ||
            !phone.value.trim() ||
            !position.value.trim()
        ) {

            showCareerStatus(
                "Please complete all required fields.",
                "error"
            );

            return false;
        }

        if (!email.validity.valid) {

            showCareerStatus(
                "Please enter a valid email address.",
                "error"
            );

            email.focus();

            return false;
        }

        return true;
    }


    // =========================================
    // FILE SELECTION
    // =========================================

    cvInput.addEventListener("change", function () {

        const file = this.files[0];

        if (!file) {

            resetFileDisplay();

            return;
        }

        if (!validateFile(file)) {

            this.value = "";

            resetFileDisplay();

            return;
        }

        uploadTitle.textContent = file.name;

        uploadDescription.textContent =
            (file.size / (1024 * 1024)).toFixed(2) +
            " MB selected";

        careerStatus.textContent = "";
        careerStatus.className = "career-status";

    });


    // =========================================
    // HANDLE GOOGLE APPS SCRIPT RESPONSE
    // =========================================

    window.addEventListener("message", function (event) {

        if (!uploadPending) return;

        const response = event.data;

        if (!response || response.type !== "MSL_CV_UPLOAD") {
            return;
        }

        if (
            response.status !== "success" &&
            response.status !== "error"
        ) {
            return;
        }

        // STOP TIMEOUT
        uploadPending = false;

        clearTimeout(uploadTimeout);

        resetSubmitButton();


        // SUCCESS RESPONSE
        if (response.status === "success") {

            showSuccessMessage();

            careerForm.reset();

            resetFileDisplay();

            cvName.value = "";
            cvType.value = "";
            cvData.value = "";

        }

        // ERROR RESPONSE
        else {

            showCareerStatus(
                "Your CV could not be uploaded. Please check your information and try again.",
                "error"
            );

        }

    });


    // =========================================
    // FORM SUBMISSION
    // =========================================

    careerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (uploadPending) return;


        // CHECK SCRIPT URL
        if (
            !GOOGLE_SCRIPT_URL.startsWith("https://script.google.com/") ||
            !GOOGLE_SCRIPT_URL.endsWith("/exec")
        ) {

            showCareerStatus(
                "Google Apps Script URL is not configured correctly.",
                "error"
            );

            return;
        }


        // VALIDATE APPLICANT
        if (!validateApplicant()) return;


        // VALIDATE CV
        const file = cvInput.files[0];

        if (!validateFile(file)) return;


        // DISABLE BUTTON
        submitButton.disabled = true;

        submitButton.textContent = "Preparing Application...";


        showCareerStatus(
            "Preparing your application. Please wait...",
            "loading"
        );


        // READ CV FILE
        const reader = new FileReader();


        reader.onload = function () {

            if (!reader.result) {

                resetSubmitButton();

                showCareerStatus(
                    "Unable to read your CV. Please try again.",
                    "error"
                );

                return;
            }


            // SET HIDDEN INPUT VALUES
            cvName.value = file.name;

            cvType.value = file.type || "";

            cvData.value = reader.result;


            // SET FORM ACTION
            careerForm.action = GOOGLE_SCRIPT_URL;

            careerForm.method = "POST";

            careerForm.enctype =
                "application/x-www-form-urlencoded";

            careerForm.target = "uploadFrame";


            // START UPLOAD
            uploadPending = true;

            submitButton.textContent = "Uploading CV...";


            showCareerStatus(
                "Your CV is being uploaded to Modern Surveyors Limited. Please do not close this page.",
                "loading"
            );


            // START TIMEOUT
            uploadTimeout = window.setTimeout(function () {

                if (!uploadPending) return;

                uploadPending = false;

                resetSubmitButton();

                showCareerStatus(
                    "We could not receive confirmation from the upload server. Your CV may already have been uploaded. Please check your Google Drive folder before submitting again.",
                    "error"
                );

            }, UPLOAD_TIMEOUT);


            // SUBMIT TO GOOGLE APPS SCRIPT
            try {

                HTMLFormElement.prototype.submit.call(careerForm);

            } catch (error) {

                uploadPending = false;

                clearTimeout(uploadTimeout);

                resetSubmitButton();

                showCareerStatus(
                    "Unable to send your application. Please try again.",
                    "error"
                );

                console.error("MSL Upload Error:", error);

            }

        };


        // FILE READING ERROR
        reader.onerror = function () {

            resetSubmitButton();

            showCareerStatus(
                "Unable to read your CV. Please select the file again.",
                "error"
            );

        };


        // READ FILE
        reader.readAsDataURL(file);

    });


    // =========================================
    // INITIAL STATE
    // =========================================

    resetFileDisplay();

} else {

    console.error(
        "MSL Career System: Required HTML elements are missing."
    );

}
