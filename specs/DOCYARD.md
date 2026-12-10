# DocYard — Product and Engineering Dossier

Compiled 23 November 2026 from internal specifications, store listings, and design audits located in `docyard/`.

## Executive summary

* **Product:** DocYard (`docyard.live`)
* **Role:** Divyansh Jain, CEO
* **Status:** In active development (Android debug APK & Windows desktop release verified)
* **Website:** https://docyard.live
* **Public Repository:** [`annie-bhaiya/docyard-website`](https://github.com/annie-bhaiya/docyard-website)
* **Single Contact:** `divyansh@docyard.live`

DocYard is an offline-first, AES-256 encrypted civic document vault and on-device utility designed to eliminate the friction of organizing, verifying, and formatting sensitive personal and academic documents in India.

---

## 1. Problem Statement

In India, citizens frequently confront severe data discrepancies across identity documents (Aadhaar, PAN, Voter ID, Passport) and academic certificates (Class 10/12 marksheets). For example, a name may appear as "Ajay Ashish Singh" on an Aadhaar card but "Ajay A Singh" on a marksheet. 

These inconsistencies typically remain undetected until an individual applies for competitive exams, passport verification, government counseling, or banking services, leading to rejected submissions or delayed verifications.

Furthermore, existing tools create compounding problems:
* **DigiLocker UX limitations:** DigiLocker's interface is difficult to navigate, lacks custom folder organization, and often returns verification records rather than complete high-resolution original files.
* **Unsafe cloud compression/conversion tools:** Users routinely upload sensitive ID proofs, income certificates, and marksheets to obscure online PDF conversion and compression websites, causing severe privacy and data security risks.
* **Unencrypted local storage:** Storing unencrypted PDFs and images in standard phone or desktop folders leaves sensitive credentials vulnerable to unauthorized local access.

---

## 2. Solution and Unique Selling Proposition (USP)

DocYard provides a secure, completely local document vault coupled with on-device intelligence:

1. **Document Health Check (USP):**
   * Automatically detects and flags cross-document discrepancies across names, dates of birth, father's names, gender, and ID numbers.
   * Runs offline with high speed, zero cloud dependency, and high heuristic accuracy.
   * Links directly to official government portals (UIDAI, Parivahan, Election Commission) with actionable steps to resolve discrepancies.

2. **On-Device OCR & Demographic Extraction:**
   * **Android:** Bundled Google ML Kit text recognition with candidate scoring and adaptive local contrast enhancement.
   * **Windows:** Native Windows OCR engine integration with dynamic contrast balancing.
   * Strict privacy boundary: zero data leaves the device for core OCR operations; no external language models autocorrect or guess missing ID digits.

3. **Application Presets & Purpose Folders:**
   * Specific preparation presets tailored to official exam cycles:
     * **JEE Main 2027 (NTA):** Photo JPEG 10–200 KB; Signature JPEG 10–100 KB; Class 10/Certificates PDF 50–300 KB.
     * **NEET UG 2026 (NTA):** Photo JPEG 10–200 KB; Signature JPEG 10–100 KB; Address/Certificates PDF 50–300 KB.
     * **CUET UG 2026 (NTA):** Photo JPEG 10–200 KB; Signature JPEG 10–50 KB; UDID/Certificates PDF 50–300 KB.
   * On-device resizing, format conversion (PNG/WebP/JPEG/PDF), compression, watermark placement, and password protection without cloud exposure.

4. **Local Security:**
   * AES-256 local encryption for stored files.
   * Local PIN lock screen with accessible keypad, inline failure states, and automatic session locking.

---

## 3. Target Audience and Market Sizing

* **Initial Go-To-Market (GTM):** Students sitting for competitive examinations in India (JEE Main, NEET UG, CUET UG) and government exam aspirants.
* **Serviceable Available Market (SAM):** ~20 million individuals appearing for national government exams annually.
* **Serviceable Obtainable Market (SOM):** ~2 million students annually registering for JEE, NEET, and CUET.
* **Future Expansion:** Job applicants, general civic document holders, and an enterprise offering ("DocYard Business") for KYC and team document management.

---

## 4. Technical Architecture

* **Mobile & Desktop Shell:** Python & Flet, packaged for Android (APK) and Windows (`backend_rust.exe` with embedded web frontend).
* **Image Processing & Computer Vision:** OpenCV 5 pipeline for document repair (blur detection, edge detection, perspective rectification, illumination normalization).
* **Storage & Encryption:** AES-256 encrypted local storage.
* **Cloud & Extension Roadmaps:** Google Cloud (Cloud Run, Cloud Tasks, Firestore) for verified web services; Chrome extension for automated portal autofill.

---

## 5. Verified Evidence and Visual Assets

Authentic screenshots from testing runs are available in `docyard/design-applied/`:
* `documents-1440.png`: Main vault interface, folder hierarchy, and document cards.
* `health-restored-1440.png`: Document Health Check results highlighting demographic discrepancies.
* `applications-1440.png`: Exam preset selection and checklist review interface.
* `editor-desktop.png`: On-device image and PDF preparation workspace.
* `lock-1440.png`: Local security PIN access interface.
