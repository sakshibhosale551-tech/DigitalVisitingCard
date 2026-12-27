"use strict";

const BUSINESS_PROFILE = {
  companyName: "AASHA-SM TECHNOLOGIES PRIVATE LIMITED",
  brandName: "AASHA-SM TECHNOLOGIES",
  brandDescriptor: "PRIVATE LIMITED",
  logoUrl: "images/aasha-sm-logo-small.jpg",
  logoAlt: "AASHA-SM Technologies logo",
  businessType: "IT Solutions & Software Development",
  tagline: "Innovating Today.\nBuilding Tomorrow.",
  intro: "Your trusted technology partner for modern, scalable and intelligent solutions.",
  about: "Your trusted technology partner for modern, scalable and intelligent solutions.",
  heroImage: "images/service-web.webp",
  heroAlt: "Laptop showing code in a bright workspace",
  heroCaption: "TECHNOLOGY, BUILT WITH PURPOSE",
  primaryPhone: "+91 9529998320",
  secondaryPhone: "+91 8446218623",
  primaryWhatsApp: "+91 9529998320",
  secondaryWhatsApp: "+91 8446218623",
  email: "adminsmtechsolution@gmail.com",
  websiteUrl: "https://www.smtechsolutions.in/",
  address: "Sinhgad Road, Dattawadi, Pune 411030, Maharashtra",
  hours: "10.00 AM - 6.30 PM",
  mapsUrl: "",
  googleBusinessUrl: "https://maps.app.goo.gl/FUyaqeGzT8THK25q9",
  googleBusinessQrImage: "images/aasha-sm-google-business-qr.png",
  socialPreviewImage: "images/og-cover.jpg",
  publicCardUrl: "", // Optional canonical override; production builds inject the deployed site URL.
  upiId: "", // Set only to the verified UPI ID supplied by the business.
  upiQrImage: "assets/upi-qr.png",
  payeeName: "AASHA-SM TECHNOLOGIES PRIVATE LIMITED",
  services: [
    { name: "Web Development", icon: "code" },
    { name: "Mobile App Development", icon: "mobile" },
    { name: "Cloud Solutions", icon: "cloud" },
    { name: "UI/UX Design", icon: "design" },
    { name: "IT Consulting", icon: "consulting" }
  ],
  gallery: [
    { image: "assets/gallery/web-development.webp", alt: "Laptop showing code in a bright workspace", caption: "Web Development" },
    { image: "assets/gallery/software-development.webp", alt: "Close view of software code on a laptop display", caption: "Software Development" },
    { image: "assets/gallery/mobile-apps.webp", alt: "Smartphone displaying mobile application icons", caption: "Mobile Applications" },
    { image: "assets/gallery/cloud-infrastructure.webp", alt: "Rows of server equipment in a data center", caption: "Cloud Infrastructure" },
    { image: "assets/gallery/digital-platforms.webp", alt: "Laptop screen with an analytics dashboard interface", caption: "Digital Platforms" }
  ],
  galleryIntro: "Visuals representing the technology areas we work in.",
  socials: {
    linkedin: "https://www.linkedin.com/company/aasha-sm-technologies/",
    instagram: "https://www.instagram.com/aashasmtechnologies.in?jplx=NXN3cGZzeW40OTA=",
    facebook: "https://www.facebook.com/share/19k2yXvv6w/"
  }
};

const ACTION_MESSAGES = {
  call: "Set primaryPhone or secondaryPhone in BUSINESS_PROFILE to activate calls.",
  whatsapp: "Set primaryPhone or secondaryPhone in BUSINESS_PROFILE to activate WhatsApp.",
  maps: "Add a business address or Google Maps URL in BUSINESS_PROFILE.",
  email: "Add a valid business email address in BUSINESS_PROFILE.",
  linkedin: "Add a valid HTTPS LinkedIn URL in BUSINESS_PROFILE.",
  instagram: "Add a valid HTTPS Instagram URL in BUSINESS_PROFILE.",
  facebook: "Add a valid HTTPS Facebook URL in BUSINESS_PROFILE.",
  googleBusiness: "Add the official Google Business Profile URL in BUSINESS_PROFILE.",
  website: "Add a valid HTTPS company website URL in BUSINESS_PROFILE."
};

const PUBLIC_CARD_URL_MISSING_MESSAGE = "QR code will be available after publishing your card.";

const toast = document.querySelector('[data-role="toast"]');
let toastTimeout;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 3600);
}

function normalizePhone(value) {
  const phone = value.trim();
  if (!/^\+?[\d\s().-]+$/.test(phone)) {
    return "";
  }

  const normalized = phone.replace(/[\s().-]/g, "");
  return /^\+?[1-9]\d{6,14}$/.test(normalized) ? normalized : "";
}

function normalizeWhatsApp(value) {
  if (!/^\+?[\d\s().-]+$/.test(value.trim())) {
    return "";
  }

  const digits = value.replace(/\D/g, "");
  return /^\d{7,15}$/.test(digits) ? digits : "";
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function safeHttpsUrl(value) {
  if (!value) {
    return "";
  }

  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

function setActionLink(element, url, message) {
  if (url) {
    element.href = url;
    element.dataset.inactive = "false";
    element.removeAttribute("aria-disabled");
    delete element.dataset.message;
    return;
  }

  element.href = "#contact";
  element.dataset.inactive = "true";
  element.dataset.message = message;
  element.removeAttribute("aria-disabled");
}

function setRoleText(role, value) {
  document.querySelectorAll(`[data-role="${role}"]`).forEach((element) => {
    element.textContent = value;
  });
}

function configureCompanyDetails() {
  const companyName = BUSINESS_PROFILE.companyName.trim();
  const brandName = BUSINESS_PROFILE.brandName.trim() || companyName;
  const description = BUSINESS_PROFILE.intro.trim();
  setRoleText("brand-name", BUSINESS_PROFILE.brandName);
  setRoleText("brand-descriptor", BUSINESS_PROFILE.brandDescriptor);
  setRoleText("company-name", BUSINESS_PROFILE.companyName);
  setRoleText("business-type", BUSINESS_PROFILE.businessType);
  setRoleText("tagline", BUSINESS_PROFILE.tagline);
  setRoleText("intro", BUSINESS_PROFILE.intro);
  setRoleText("about", BUSINESS_PROFILE.about);
  setRoleText("footer-name", BUSINESS_PROFILE.companyName);
  setRoleText("year", String(new Date().getFullYear()));
  setRoleText("payee-name", BUSINESS_PROFILE.payeeName || BUSINESS_PROFILE.companyName);
  setRoleText("google-business-name", BUSINESS_PROFILE.companyName);

  document.title = `${brandName} | Digital Visiting Card`;
  const metadata = [
    ['meta[name="description"]', description],
    ['meta[property="og:site_name"]', brandName],
    ['meta[property="og:title"]', `${brandName} | Digital Visiting Card`],
    ['meta[property="og:description"]', description],
    ['meta[name="twitter:title"]', `${brandName} | Digital Visiting Card`],
    ['meta[name="twitter:description"]', description]
  ];
  metadata.forEach(([selector, value]) => {
    const element = document.querySelector(selector);
    if (element) element.content = value;
  });
  const previewImage = String(BUSINESS_PROFILE.socialPreviewImage || "").trim();
  if (previewImage) {
    const absolutePreviewImage = new URL(previewImage, document.baseURI).href;
    ['meta[property="og:image"]', 'meta[name="twitter:image"]'].forEach((selector) => {
      const element = document.querySelector(selector);
      if (element) element.content = absolutePreviewImage;
    });
  }

  document.querySelectorAll('[data-role="company-logo"]').forEach((image) => {
    if (BUSINESS_PROFILE.logoUrl.trim()) image.src = BUSINESS_PROFILE.logoUrl.trim();
    image.alt = BUSINESS_PROFILE.logoAlt.trim() || `${brandName} logo`;
  });
  const heroImage = document.querySelector('[data-role="hero-image"]');
  if (heroImage) {
    if (BUSINESS_PROFILE.heroImage.trim()) heroImage.src = BUSINESS_PROFILE.heroImage.trim();
    heroImage.alt = BUSINESS_PROFILE.heroAlt.trim() || `${brandName} technology services`;
  }
  setRoleText("hero-caption", BUSINESS_PROFILE.heroCaption);
  setRoleText("gallery-intro", BUSINESS_PROFILE.galleryIntro);
  setRoleText("google-qr-brand", brandName);
  setRoleText("qr-brand-name", brandName);
  setRoleText("copyright-brand", brandName);
  document.querySelector('[data-role="brand-link"]')?.setAttribute("aria-label", `${brandName} company card`);
}

const SERVICE_ICON_MARKUP = {
  code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-13-4 16"/>',
  mobile: '<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M10 18.2h4"/>',
  cloud: '<path d="M6.5 18.5h11a4 4 0 0 0 .4-8A6 6 0 0 0 6.4 9a4.8 4.8 0 0 0 .1 9.5Z"/>',
  design: '<rect x="3" y="3.5" width="18" height="17" rx="2"/><path d="M3 9h18M9 9v11.5m5-7h4m-4 3.5h4"/>',
  consulting: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="m10.8 7.2-4.5 8.5m6.9-8.5 4.5 8.5M7.5 18h9"/>'
};

function renderServices() {
  const list = document.querySelector('[data-role="services-list"]');
  if (!list) return;
  const services = Array.isArray(BUSINESS_PROFILE.services) ? BUSINESS_PROFILE.services : [];
  list.replaceChildren();
  services.forEach((service) => {
    const entry = typeof service === "string" ? { name: service, icon: "" } : service;
    if (!entry?.name?.trim()) return;
    const item = document.createElement("li");
    item.className = "service-item";
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = SERVICE_ICON_MARKUP[entry.icon] || "<circle cx=\"12\" cy=\"12\" r=\"6\"/>";
    const label = document.createElement("span");
    label.textContent = entry.name.trim();
    item.append(icon, label);
    list.append(item);
  });
  setRoleText("services-count", `01 — ${String(services.length).padStart(2, "0")}`);
}

function renderGalleryItems() {
  const section = document.querySelector('[data-role="gallery-section"]');
  const grid = document.querySelector('[data-role="gallery-grid"]');
  if (!section || !grid) return;
  const items = Array.isArray(BUSINESS_PROFILE.gallery) ? BUSINESS_PROFILE.gallery : [];
  grid.replaceChildren();
  items.forEach((entry) => {
    if (!entry?.image || !entry?.alt || !entry?.caption) return;
    const button = document.createElement("button");
    button.className = "gallery-tile";
    button.type = "button";
    button.dataset.action = "open-gallery";
    button.dataset.caption = entry.caption;
    button.setAttribute("aria-label", `View larger: ${entry.caption}`);
    const image = document.createElement("img");
    image.src = entry.image;
    image.alt = entry.alt;
    image.width = Number(entry.width) || 1400;
    image.height = Number(entry.height) || 1000;
    image.loading = "lazy";
    image.decoding = "async";
    const caption = document.createElement("span");
    caption.className = "gallery-caption";
    caption.append(document.createTextNode(entry.caption));
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    caption.append(arrow);
    button.append(image, caption);
    grid.append(button);
  });
  section.hidden = items.length === 0;
  setRoleText("gallery-count", `01 — ${String(items.length).padStart(2, "0")}`);
}

const SOCIAL_ICON_IDS = {
  linkedin: "icon-linkedin",
  facebook: "icon-facebook",
  instagram: "icon-instagram"
};

function renderSocialLinks() {
  const container = document.querySelector('[data-role="social-links"]');
  if (!container) return;
  container.replaceChildren();
  Object.entries(BUSINESS_PROFILE.socials || {}).forEach(([network, url]) => {
    const link = document.createElement("a");
    link.dataset.social = network;
    link.href = "#contact";
    const label = network.replace(/[-_]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
    link.setAttribute("aria-label", label);
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.classList.add("icon");
    icon.setAttribute("aria-hidden", "true");
    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", `#${SOCIAL_ICON_IDS[network.toLowerCase()] || "icon-share"}`);
    icon.append(use);
    link.append(icon);
    container.append(link);
  });
}

function configureContactLinks() {
  const phoneNumbers = {
    primary: String(BUSINESS_PROFILE.primaryPhone || "").trim(),
    secondary: String(BUSINESS_PROFILE.secondaryPhone || "").trim()
  };
  const whatsappPhoneNumbers = {
    primary: String(BUSINESS_PROFILE.primaryWhatsApp || "").trim(),
    secondary: String(BUSINESS_PROFILE.secondaryWhatsApp || "").trim()
  };
  const normalizedPhones = Object.fromEntries(
    Object.entries(phoneNumbers).map(([label, number]) => [label, normalizePhone(number)])
  );
  const normalizedWhatsAppNumbers = Object.fromEntries(
    Object.entries(whatsappPhoneNumbers).map(([label, number]) => [label, normalizeWhatsApp(number)])
  );
  const email = BUSINESS_PROFILE.email.trim();
  const validEmail = isValidEmail(email);
  const websiteUrl = safeHttpsUrl(BUSINESS_PROFILE.websiteUrl.trim());
  const address = BUSINESS_PROFILE.address.trim();
  const explicitMapsUrl = safeHttpsUrl(BUSINESS_PROFILE.mapsUrl.trim());
  const mapsUrl = explicitMapsUrl
    || (address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}` : "");

  document.querySelectorAll('[data-action="call"][data-contact]').forEach((link) => {
    const phone = normalizedPhones[link.dataset.contact] || "";
    setActionLink(link, phone ? `tel:${phone}` : "", ACTION_MESSAGES.call);
  });
  document.querySelectorAll('[data-action="whatsapp"][data-contact]').forEach((link) => {
    const whatsapp = normalizedWhatsAppNumbers[link.dataset.contact] || "";
    setActionLink(link, whatsapp ? `https://wa.me/${whatsapp}` : "", ACTION_MESSAGES.whatsapp);
  });
  document.querySelectorAll('[data-action="maps"]').forEach((link) => {
    setActionLink(link, mapsUrl, ACTION_MESSAGES.maps);
  });

  document.querySelectorAll("[data-contact-number]").forEach((numberDisplay) => {
    const contact = numberDisplay.dataset.contactNumber;
    const [label, type] = contact.split("-");
    const number = type === "whatsapp" ? whatsappPhoneNumbers[label] : phoneNumbers[label];
    numberDisplay.textContent = number || "Number not configured";
  });

  const emailLink = document.querySelector('[data-role="email"]');
  if (emailLink) {
    const emailText = validEmail ? email : email ? "Check email format in script.js" : "Add email in script.js";
    const emailValue = emailLink.querySelector("strong");
    if (emailValue) emailValue.textContent = emailText;
    else emailLink.textContent = emailText;
    setActionLink(emailLink, validEmail ? `mailto:${email}` : "", ACTION_MESSAGES.email);
  }

  const websiteLink = document.querySelector('[data-role="website"]');
  if (websiteLink) {
    const websiteText = websiteUrl ? new URL(websiteUrl).hostname : "Add website URL in script.js";
    const websiteValue = websiteLink.querySelector("strong");
    if (websiteValue) websiteValue.textContent = websiteText;
    else websiteLink.textContent = websiteText;
    setActionLink(websiteLink, websiteUrl, ACTION_MESSAGES.website);
    if (websiteUrl) {
      websiteLink.target = "_blank";
      websiteLink.rel = "noopener noreferrer";
    } else {
      websiteLink.removeAttribute("target");
      websiteLink.removeAttribute("rel");
    }
  }

  const addressDisplay = document.querySelector('[data-role="address"]');
  if (addressDisplay) {
    const addressValue = addressDisplay.querySelector("strong");
    if (addressValue) addressValue.textContent = address || "Add business address in script.js";
    else addressDisplay.textContent = address || "Add business address in script.js";
    setActionLink(addressDisplay, mapsUrl, ACTION_MESSAGES.maps);
    if (mapsUrl) {
      addressDisplay.target = "_blank";
      addressDisplay.rel = "noopener noreferrer";
    }
  }
  const hoursDisplay = document.querySelector('[data-role="hours"]');
  if (hoursDisplay) {
    hoursDisplay.textContent = BUSINESS_PROFILE.hours.trim() || "Add opening hours in script.js";
  }

  document.querySelectorAll("[data-social]").forEach((link) => {
    const network = link.dataset.social;
    const configuredUrl = String(BUSINESS_PROFILE.socials?.[network] || "").trim();
    const url = safeHttpsUrl(configuredUrl);
    setActionLink(link, url, ACTION_MESSAGES[network] || `Add a valid HTTPS ${network} URL in BUSINESS_PROFILE.`);
    if (url) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.removeAttribute("target");
      link.removeAttribute("rel");
    }
  });

  const issues = [];
  Object.entries(phoneNumbers).forEach(([label, number]) => {
    if (number && !normalizedPhones[label]) issues.push(`${label} phone number`);
  });
  Object.entries(whatsappPhoneNumbers).forEach(([label, number]) => {
    if (number && !normalizedWhatsAppNumbers[label]) issues.push(`${label} WhatsApp number`);
  });
  if (email && !validEmail) {
    issues.push("email");
  }

  const contactHint = document.querySelector('[data-role="contact-hint"]');
  if (contactHint) {
    contactHint.textContent = issues.length
    ? `Check the ${issues.join(" and ")} format in BUSINESS_PROFILE.`
    : Object.values(normalizedPhones).some(Boolean)
      ? "Configured contact links are ready."
      : "Add your verified contact details in script.js to activate these links.";
  }

  const socialHint = document.querySelector(".social-hint");
  if (socialHint) {
    socialHint.textContent = Object.values(BUSINESS_PROFILE.socials || {}).some((value) => safeHttpsUrl(value))
      ? "Configured profile links are ready."
      : "Add profile URLs in script.js.";
  }
}

function escapeVCard(value) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r\n|\r|\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function downloadVCard() {
  const name = BUSINESS_PROFILE.companyName.trim();
  if (!name) {
    showToast("Set the company name in BUSINESS_PROFILE before saving this contact.");
    return;
  }

  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escapeVCard(name)};;;;`,
    `FN:${escapeVCard(name)}`,
    `ORG:${escapeVCard(name)}`
  ];
  const phoneNumbers = [
    normalizePhone(BUSINESS_PROFILE.primaryPhone),
    normalizePhone(BUSINESS_PROFILE.secondaryPhone)
  ].filter(Boolean);
  const email = BUSINESS_PROFILE.email.trim();
  const address = BUSINESS_PROFILE.address.trim();

  phoneNumbers.forEach((phone) => lines.push(`TEL;TYPE=WORK,VOICE:${phone}`));
  if (isValidEmail(email)) {
    lines.push(`EMAIL;TYPE=WORK:${escapeVCard(email)}`);
  }
  if (address) {
    lines.push(`ADR;TYPE=WORK:;;${escapeVCard(address)};;;;`);
  }
  lines.push("END:VCARD");

  const file = new Blob([`${lines.join("\r\n")}\r\n`], { type: "text/vcard;charset=utf-8" });
  const downloadUrl = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "company"}-contact.vcf`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  showToast("Your company contact card has been downloaded.");
}

let qrLibraryPromise;

function loadQrLibrary() {
  if (!qrLibraryPromise) {
    qrLibraryPromise = import("https://esm.sh/qrcode@1.5.4?bundle").then((module) => module.default || module);
  }
  return qrLibraryPromise;
}

async function renderQr(canvas, placeholder, status, errorElement, payload, ariaLabel, emptyMessage) {
  if (!canvas || !placeholder || !status || !errorElement) return false;

  canvas.hidden = true;
  placeholder.hidden = false;
  status.textContent = emptyMessage;
  errorElement.textContent = "";
  if (!payload) return false;

  try {
    const QRCode = await loadQrLibrary();
    if (!canvas.isConnected) return false;
    await QRCode.toCanvas(canvas, payload, {
      errorCorrectionLevel: "H",
      margin: 4,
      width: canvas.width,
      color: { dark: "#10182a", light: "#ffffff" }
    });
    canvas.setAttribute("aria-label", ariaLabel);
    canvas.hidden = false;
    placeholder.hidden = true;
    status.textContent = payload;
    return true;
  } catch (error) {
    errorElement.textContent = error instanceof Error
      ? `QR code unavailable: ${error.message}`
      : "QR code could not be generated.";
    return false;
  }
}

function getPublicCardUrl() {
  const isPreviewHost = (hostname) => {
    const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
    return host === "localhost"
      || host === "::1"
      || /^127(?:\.\d{1,3}){3}$/.test(host)
      || /\.(?:localhost|local|test)$/.test(host);
  };
  if (window.location.protocol !== "https:" || isPreviewHost(window.location.hostname)) {
    return "";
  }

  const configuredUrl = BUSINESS_PROFILE.publicCardUrl.trim();
  const configuredHttpsUrl = safeHttpsUrl(configuredUrl);
  if (configuredHttpsUrl && !isPreviewHost(new URL(configuredHttpsUrl).hostname)) return configuredHttpsUrl;
  const siteUrl = document.querySelector('meta[name="site-url"]')?.content.trim() || "";
  const configuredSiteUrl = safeHttpsUrl(siteUrl);
  if (configuredSiteUrl && !isPreviewHost(new URL(configuredSiteUrl).hostname)) {
    return configuredSiteUrl;
  }
  // On deployment the page's own canonical URL is the correct QR payload.
  // Never encode localhost or an insecure preview URL as a public destination.
  return `${window.location.origin}${window.location.pathname}`;
}

function getPublicCardUrlOrNotify() {
  const url = getPublicCardUrl();
  if (url) {
    return url;
  }

  showToast(BUSINESS_PROFILE.publicCardUrl.trim()
    ? "Set a valid deployed HTTPS URL in BUSINESS_PROFILE.publicCardUrl."
    : PUBLIC_CARD_URL_MISSING_MESSAGE);
  return "";
}

function renderShareQr() {
  const canvas = document.querySelector('[data-role="share-qr"]');
  const placeholder = document.querySelector('[data-role="share-placeholder"]');
  const status = document.querySelector('[data-role="share-status"]');
  const error = document.querySelector('[data-role="share-error"]');
  const configuredUrl = BUSINESS_PROFILE.publicCardUrl.trim();
  const shareUrl = getPublicCardUrl();

  if (!canvas || !placeholder || !status || !error) return;

  if (!shareUrl) {
    renderQr(canvas, placeholder, status, error, "", "", PUBLIC_CARD_URL_MISSING_MESSAGE);
    if (configuredUrl) {
      error.textContent = "Set a valid deployed HTTPS URL in BUSINESS_PROFILE.publicCardUrl.";
    }
    return;
  }

  renderQr(
    canvas,
    placeholder,
    status,
    error,
    shareUrl,
    `QR code to open ${BUSINESS_PROFILE.companyName}`,
    PUBLIC_CARD_URL_MISSING_MESSAGE
  );
}

function renderPaymentQr() {
  const canvas = document.querySelector('[data-role="upi-qr"]');
  const placeholder = document.querySelector('[data-role="upi-placeholder"]');
  const status = document.querySelector('[data-role="upi-label"]');
  const error = document.querySelector('[data-role="upi-error"]');
  const section = document.querySelector('[data-role="payment-section"]');
  const image = document.querySelector('[data-role="upi-qr-image"]');
  const idDisplay = document.querySelector('[data-role="upi-id-display"]');
  const viewButton = document.querySelector('[data-action="view-upi-qr"]');
  const downloadButton = document.querySelector('[data-action="download-upi-qr"]');
  const payee = BUSINESS_PROFILE.payeeName.trim() || BUSINESS_PROFILE.companyName.trim();
  const upiId = BUSINESS_PROFILE.upiId.trim();

  if (!canvas || !placeholder || !status || !error || !section || !image || !idDisplay) return;
  section.hidden = false;
  idDisplay.textContent = upiId || "YOUR_UPI_ID";
  image.hidden = true;
  image.onload = () => {
    if (!upiId) {
      image.hidden = false;
      placeholder.hidden = true;
      if (viewButton) viewButton.disabled = false;
      if (downloadButton) downloadButton.disabled = false;
    }
  };
  image.onerror = () => {
    image.hidden = true;
    if (!upiId) {
      placeholder.hidden = false;
      const note = placeholder.querySelectorAll("span")[1];
      if (note) note.textContent = "OFFICIAL QR IMAGE REQUIRED";
    }
  };
  const qrImageUrl = String(BUSINESS_PROFILE.upiQrImage || "").trim();
  if (qrImageUrl) image.src = qrImageUrl;

  if (!upiId) {
    canvas.hidden = true;
    placeholder.hidden = false;
    status.textContent = "YOUR_UPI_ID";
    return;
  }
  if (!/^[\w.-]{2,256}@[A-Za-z0-9.-]{2,64}$/.test(upiId) || !payee) {
    canvas.hidden = true;
    placeholder.hidden = false;
    error.textContent = "Enter a valid UPI ID and payee name.";
    return;
  }

  const paymentUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payee)}&cu=INR`;
  renderQr(
    canvas,
    placeholder,
    status,
    error,
    paymentUri,
    `UPI payment QR code for ${payee}`,
    "Add a UPI ID in script.js."
  ).then((rendered) => {
    if (rendered) {
      image.hidden = true;
      placeholder.hidden = true;
      status.textContent = upiId;
      if (viewButton) viewButton.disabled = false;
      if (downloadButton) downloadButton.disabled = false;
    }
  });
}

function configureUpiQrActions() {
  const modal = document.querySelector('[data-role="upi-modal"]');
  const modalCanvas = document.querySelector('[data-role="upi-modal-canvas"]');
  const modalImage = document.querySelector('[data-role="upi-modal-image"]');
  const modalId = document.querySelector('[data-role="upi-modal-id"]');
  const canvas = document.querySelector('[data-role="upi-qr"]');
  const image = document.querySelector('[data-role="upi-qr-image"]');
  const idDisplay = document.querySelector('[data-role="upi-id-display"]');
  const viewButton = document.querySelector('[data-action="view-upi-qr"]');
  const downloadButton = document.querySelector('[data-action="download-upi-qr"]');
  if (!modal || !modalCanvas || !modalImage || !modalId || !canvas || !image || !idDisplay) return;

  viewButton?.addEventListener("click", () => {
    if (canvas.hidden && image.hidden) {
      showToast("Add the official UPI QR image at assets/upi-qr.png or set a valid UPI ID.");
      return;
    }
    modalId.textContent = idDisplay.textContent;
    if (canvas.hidden) {
      modalCanvas.hidden = true;
      modalImage.src = image.src;
      modalImage.hidden = false;
    } else {
      const context = modalCanvas.getContext("2d");
      if (!context) {
        showToast("UPI QR preview is unavailable in this browser.");
        return;
      }
      context.clearRect(0, 0, modalCanvas.width, modalCanvas.height);
      context.drawImage(canvas, 0, 0, modalCanvas.width, modalCanvas.height);
      modalImage.hidden = true;
      modalCanvas.hidden = false;
    }
    if (typeof modal.showModal === "function") modal.showModal();
    else modal.setAttribute("open", "");
  });

  downloadButton?.addEventListener("click", () => {
    if (canvas.hidden && image.hidden) {
      showToast("Add the official UPI QR image at assets/upi-qr.png or set a valid UPI ID.");
      return;
    }
    if (canvas.hidden) {
      const link = document.createElement("a");
      link.href = image.src;
      link.download = "aasha-sm-technologies-upi-qr.png";
      document.body.append(link);
      link.click();
      link.remove();
      return;
    }
    canvas.toBlob((blob) => {
      if (!blob) {
        showToast("Unable to create the UPI QR PNG.");
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "aasha-sm-technologies-upi-qr.png";
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  });

  document.querySelector('[data-action="close-upi-qr"]')?.addEventListener("click", () => {
    if (typeof modal.close === "function") modal.close();
    else modal.removeAttribute("open");
  });
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      if (typeof modal.close === "function") modal.close();
      else modal.removeAttribute("open");
    }
  });
}

function configureGallery() {
  const modal = document.querySelector('[data-role="gallery-modal"]');
  const modalImage = document.querySelector('[data-role="gallery-modal-image"]');
  const modalTitle = document.querySelector('[data-role="gallery-modal-title"]');
  if (!modal || !modalImage || !modalTitle) return;

  document.querySelectorAll('[data-action="open-gallery"]').forEach((button) => {
    button.addEventListener("click", () => {
      const image = button.querySelector("img");
      if (!image) return;
      modalImage.src = image.currentSrc || image.src;
      modalImage.alt = image.alt;
      modalTitle.textContent = button.dataset.caption || image.alt;
      if (typeof modal.showModal === "function") modal.showModal();
      else modal.setAttribute("open", "");
    });
  });

  document.querySelector('[data-action="close-gallery"]')?.addEventListener("click", () => {
    if (typeof modal.close === "function") modal.close();
    else modal.removeAttribute("open");
  });
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      if (typeof modal.close === "function") modal.close();
      else modal.removeAttribute("open");
    }
  });
}

function safeLocalQrImage(value) {
  const segments = value.split("/");
  if (
    !/^(images|assets)\//.test(value)
    || segments.some((segment) => !segment || segment === "." || segment === "..")
    || !/\.(png|jpe?g|webp|svg)$/i.test(value)
  ) {
    return "";
  }
  return value;
}

function renderGoogleBusinessQr() {
  const image = document.querySelector('[data-role="google-business-qr-image"]');
  const placeholder = document.querySelector('[data-role="google-business-placeholder"]');
  const status = document.querySelector('[data-role="google-business-status"]');
  const error = document.querySelector('[data-role="google-business-error"]');
  const link = document.querySelector('[data-action="google-business"]');
  const configuredUrl = BUSINESS_PROFILE.googleBusinessUrl.trim();
  const profileUrl = safeHttpsUrl(configuredUrl);
  const configuredImage = BUSINESS_PROFILE.googleBusinessQrImage.trim();
  const localImage = safeLocalQrImage(configuredImage);

  if (!image || !placeholder || !status || !error || !link) return;

  image.hidden = true;
  placeholder.hidden = false;
  image.onload = null;
  image.onerror = null;
  setActionLink(link, profileUrl, ACTION_MESSAGES.googleBusiness);
  if (profileUrl) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.removeAttribute("target");
    link.removeAttribute("rel");
  }

  status.textContent = "Add the official Google Business Profile QR image to images/ and set googleBusinessQrImage in script.js.";
  error.textContent = "";
  if (configuredUrl && !profileUrl) {
    error.textContent = "Set a valid HTTPS Google Business Profile URL in script.js.";
  }
  if (!configuredImage) {
    return;
  }
  if (!localImage) {
    error.textContent = "The QR image must be a local image inside the images folder.";
    return;
  }

  image.onload = () => {
    placeholder.hidden = true;
    image.hidden = false;
    status.textContent = "Official Google Business Profile QR code.";
  };
  image.onerror = () => {
    image.hidden = true;
    placeholder.hidden = false;
    status.textContent = "Add the official Google Business Profile QR image to images/ and set googleBusinessQrImage in script.js.";
    error.textContent = "The configured local QR image could not be loaded.";
  };
  image.src = localImage;
}

function configureNavigation() {
  const toggle = document.querySelector('[data-action="nav-toggle"]');
  const navigation = document.querySelector("#primary-navigation");

  if (!toggle || !navigation) {
    return;
  }

  function closeNavigation() {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  }

  toggle.addEventListener("click", () => {
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isExpanded));
    toggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isExpanded);
  });
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      closeNavigation();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNavigation();
    }
  });
}

async function shareDigitalCard() {
  const url = getPublicCardUrlOrNotify();
  if (!url) {
    return;
  }

  const shareData = {
    title: BUSINESS_PROFILE.companyName,
    text: BUSINESS_PROFILE.intro,
    url
  };

  if (typeof navigator.share === "function") {
    try {
      await navigator.share(shareData);
      showToast("Digital visiting card shared.");
      return;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }
    }
  }

  try {
    if (!navigator.clipboard?.writeText) {
      throw new Error("Clipboard access is unavailable in this browser.");
    }
    await navigator.clipboard.writeText(url);
    showToast("Digital visiting card link copied to the clipboard.");
  } catch (error) {
    showToast(error instanceof Error ? `Unable to share the card: ${error.message}` : "Unable to share the card.");
  }
}

async function copyPublicCardLink() {
  const url = getPublicCardUrlOrNotify();
  if (!url) {
    return;
  }

  try {
    if (!navigator.clipboard?.writeText) {
      throw new Error("Clipboard access is unavailable in this browser.");
    }
    await navigator.clipboard.writeText(url);
    showToast("Card link copied to the clipboard.");
  } catch (error) {
    showToast(error instanceof Error ? `Unable to copy the card link: ${error.message}` : "Unable to copy the card link.");
  }
}

async function downloadShareQr() {
  const url = getPublicCardUrlOrNotify();
  if (!url) {
    return;
  }

  const canvas = document.querySelector('[data-role="share-qr"]');
  const placeholder = document.querySelector('[data-role="share-placeholder"]');
  const status = document.querySelector('[data-role="share-status"]');
  const error = document.querySelector('[data-role="share-error"]');
  if (!canvas || !placeholder || !status || !error) return;

  const rendered = await renderQr(
    canvas,
    placeholder,
    status,
    error,
    url,
    `QR code to open ${BUSINESS_PROFILE.companyName}`,
    PUBLIC_CARD_URL_MISSING_MESSAGE
  );
  if (!rendered) {
    showToast(error.textContent || "The card QR code is not available to download.");
    return;
  }

  try {
    canvas.toBlob((blob) => {
      if (!blob) {
        showToast("Unable to create the QR code PNG.");
        return;
      }

      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = "aasha-sm-technologies-digital-card-qr.png";
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
      showToast("Digital visiting card QR downloaded as PNG.");
    }, "image/png");
  } catch (error) {
    showToast(error instanceof Error ? `Unable to download the QR code: ${error.message}` : "Unable to download the QR code.");
  }
}

function configureQrModal() {
  const modal = document.querySelector('[data-role="qr-modal"]');
  const modalCanvas = document.querySelector('[data-role="modal-qr"]');
  const openButton = document.querySelector('[data-action="open-qr"]');
  if (!modal || !modalCanvas || !openButton) return;
  openButton.addEventListener("click", async () => {
    const url = getPublicCardUrlOrNotify();
    if (!url) return;
    try {
      const QRCode = await loadQrLibrary();
      await QRCode.toCanvas(modalCanvas, url, {
        errorCorrectionLevel: "H",
        margin: 4,
        width: modalCanvas.width,
        color: { dark: "#10182a", light: "#ffffff" }
      });
      if (typeof modal.showModal === "function") modal.showModal();
      else modal.setAttribute("open", "");
    } catch (error) {
      showToast(error instanceof Error ? `QR code unavailable: ${error.message}` : "QR code could not be generated.");
    }
  });
  document.querySelector('[data-action="close-qr"]')?.addEventListener("click", () => {
    if (typeof modal.close === "function") modal.close();
    else modal.removeAttribute("open");
  });
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      if (typeof modal.close === "function") modal.close();
      else modal.removeAttribute("open");
    }
  });
}

document.addEventListener("click", (event) => {
  const actionLink = event.target.closest("a[data-action], a[data-social]");
  if (actionLink?.dataset.inactive === "true") {
    event.preventDefault();
    showToast(actionLink.dataset.message || "Complete this company detail in BUSINESS_PROFILE first.");
  }

  if (event.target.closest('[data-action="vcard"]')) {
    downloadVCard();
  }
  if (event.target.closest('[data-action="share"]')) {
    shareDigitalCard();
  }
  if (event.target.closest('[data-action="copy-card-link"]')) {
    copyPublicCardLink();
  }
  if (event.target.closest('[data-action="download-share-qr"]')) {
    downloadShareQr();
  }
});

configureCompanyDetails();
renderServices();
renderGalleryItems();
renderSocialLinks();
configureContactLinks();
configureNavigation();
renderShareQr();
renderPaymentQr();
configureUpiQrActions();
configureGallery();
renderGoogleBusinessQr();
configureQrModal();
